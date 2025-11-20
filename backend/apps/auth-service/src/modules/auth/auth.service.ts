import { Injectable, UnauthorizedException, NotFoundException, BadRequestException, Inject } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { InjectModel } from '@nestjs/mongoose';
import { ClientProxy } from '@nestjs/microservices';
import { Model } from 'mongoose';
import { randomBytes } from 'crypto';
import { UserService } from '../user/user.service';
import {
  RegisterDto,
  LoginDto,
  RefreshTokenDto,
  AuthResponseDto,
  UserResponseDto,
  RequestEmailVerificationDto,
  VerifyEmailDto,
  RequestPasswordResetDto,
  ResetPasswordDto,
  IJwtPayload,
} from '@app/common';
import { AppConfigService } from '@app/config';
import { EmailVerificationToken, EmailVerificationTokenDocument } from '../../schemas/email-verification-token.schema';
import { PasswordResetToken, PasswordResetTokenDocument } from '../../schemas/password-reset-token.schema';

@Injectable()
export class AuthService {
  constructor(
    private userService: UserService,
    private jwtService: JwtService,
    private configService: AppConfigService,
    @InjectModel(EmailVerificationToken.name)
    private emailVerificationTokenModel: Model<EmailVerificationTokenDocument>,
    @InjectModel(PasswordResetToken.name)
    private passwordResetTokenModel: Model<PasswordResetTokenDocument>,
    @Inject('EMAIL_SERVICE')
    private emailClient: ClientProxy,
  ) {}

  async register(registerDto: RegisterDto): Promise<AuthResponseDto> {
    const user = await this.userService.create(registerDto);

    // Generate email verification token and send email
    const token = await this.createEmailVerificationToken(user._id.toString());

    // Send verification email (non-blocking)
    const frontendUrl = process.env.FRONTEND_URL || 'http://localhost:3001';
    const verificationUrl = `${frontendUrl}/verify-email?token=${token}`;

    try {
      this.emailClient.emit('email_send_template', {
        to: user.email,
        templateKey: 'user_verification',
        templateData: {
          userName: user.name,
          verificationUrl,
          expiresInHours: 24,
        },
      });
    } catch (error) {
      // Log error but don't block registration
      console.error('Failed to send verification email:', error);
    }

    const tokens = await this.generateTokens(user);

    return {
      accessToken: tokens.accessToken,
      refreshToken: tokens.refreshToken,
      user: {
        id: user._id.toString(),
        email: user.email,
        role: user.role,
        isEmailVerified: user.isEmailVerified,
        name: user.name,
      },
    };
  }

  async login(loginDto: LoginDto): Promise<AuthResponseDto> {
    const user = await this.userService.findByEmail(loginDto.email);

    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const isPasswordValid = await this.userService.validatePassword(user, loginDto.password);

    if (!isPasswordValid) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const tokens = await this.generateTokens(user);

    return {
      accessToken: tokens.accessToken,
      refreshToken: tokens.refreshToken,
      user: {
        id: user._id.toString(),
        email: user.email,
        role: user.role,
        isEmailVerified: user.isEmailVerified,
        name: user.name,
      },
    };
  }

  async refreshToken(refreshTokenDto: RefreshTokenDto): Promise<{ accessToken: string }> {
    try {
      const payload = this.jwtService.verify(refreshTokenDto.refreshToken, {
        secret: this.configService.jwt.refreshTokenSecret,
      }) as IJwtPayload;

      const user = await this.userService.findById(payload.sub);

      if (!user) {
        throw new UnauthorizedException('Invalid refresh token');
      }

      const accessToken = this.jwtService.sign(
        { sub: user._id.toString(), email: user.email, role: user.role },
        {
          secret: this.configService.jwt.accessTokenSecret,
          expiresIn: this.configService.jwt.accessTokenExpiresIn,
        },
      );

      return { accessToken };
    } catch (error) {
      throw new UnauthorizedException('Invalid refresh token');
    }
  }

  async getCurrentUser(userId: string): Promise<UserResponseDto> {
    const user = await this.userService.findById(userId);

    if (!user) {
      throw new NotFoundException('User not found');
    }

    return {
      id: user._id.toString(),
      email: user.email,
      role: user.role,
      isEmailVerified: user.isEmailVerified,
      name: user.name,
      tenantId: user.tenantId,
      createdAt: user.createdAt!,
      updatedAt: user.updatedAt!,
    };
  }

  async requestEmailVerification(dto: RequestEmailVerificationDto): Promise<{ message: string }> {
    const user = await this.userService.findByEmail(dto.email);

    if (!user) {
      // Don't reveal if user exists
      return { message: 'If the email exists, a verification link has been sent' };
    }

    if (user.isEmailVerified) {
      throw new BadRequestException('Email is already verified');
    }

    const token = await this.createEmailVerificationToken(user._id.toString());

    // Send email with verification link
    const frontendUrl = process.env.FRONTEND_URL || 'http://localhost:3001';
    const verificationUrl = `${frontendUrl}/verify-email?token=${token}`;

    try {
      this.emailClient.emit('email_send_template', {
        to: user.email,
        templateKey: 'user_verification',
        templateData: {
          userName: user.name,
          verificationUrl,
          expiresInHours: 24,
        },
      });
    } catch (error) {
      console.error('Failed to send verification email:', error);
    }

    return { message: 'Verification email sent' };
  }

  async verifyEmail(dto: VerifyEmailDto): Promise<{ message: string }> {
    const tokenDoc = await this.emailVerificationTokenModel.findOne({
      token: dto.token,
      used: false,
    });

    if (!tokenDoc) {
      throw new BadRequestException('Invalid or expired token');
    }

    if (tokenDoc.expiresAt < new Date()) {
      throw new BadRequestException('Token has expired');
    }

    await this.userService.markEmailAsVerified(tokenDoc.userId.toString());
    tokenDoc.used = true;
    await tokenDoc.save();

    return { message: 'Email verified successfully' };
  }

  async requestPasswordReset(dto: RequestPasswordResetDto): Promise<{ message: string }> {
    const user = await this.userService.findByEmail(dto.email);

    if (!user) {
      // Don't reveal if user exists
      return { message: 'If the email exists, a password reset link has been sent' };
    }

    const token = await this.createPasswordResetToken(user._id.toString());

    // Send email with password reset link
    const frontendUrl = process.env.FRONTEND_URL || 'http://localhost:3001';
    const resetUrl = `${frontendUrl}/reset-password?token=${token}`;

    try {
      this.emailClient.emit('email_send_template', {
        to: user.email,
        templateKey: 'password_reset',
        templateData: {
          userName: user.name,
          resetUrl,
          expiresInHours: 1,
        },
      });
    } catch (error) {
      console.error('Failed to send password reset email:', error);
    }

    return { message: 'Password reset email sent' };
  }

  async resetPassword(dto: ResetPasswordDto): Promise<{ message: string }> {
    const tokenDoc = await this.passwordResetTokenModel.findOne({
      token: dto.token,
      used: false,
    });

    if (!tokenDoc) {
      throw new BadRequestException('Invalid or expired token');
    }

    if (tokenDoc.expiresAt < new Date()) {
      throw new BadRequestException('Token has expired');
    }

    await this.userService.updatePassword(tokenDoc.userId.toString(), dto.newPassword);
    tokenDoc.used = true;
    await tokenDoc.save();

    return { message: 'Password reset successfully' };
  }

  private async generateTokens(user: any): Promise<{ accessToken: string; refreshToken: string }> {
    const payload: IJwtPayload = {
      sub: user._id.toString(),
      email: user.email,
      role: user.role,
    };

    const accessToken = this.jwtService.sign(payload, {
      secret: this.configService.jwt.accessTokenSecret,
      expiresIn: this.configService.jwt.accessTokenExpiresIn,
    });

    const refreshToken = this.jwtService.sign(payload, {
      secret: this.configService.jwt.refreshTokenSecret,
      expiresIn: this.configService.jwt.refreshTokenExpiresIn,
    });

    return { accessToken, refreshToken };
  }

  private async createEmailVerificationToken(userId: string): Promise<string> {
    // Invalidate any existing tokens
    await this.emailVerificationTokenModel.updateMany(
      { userId, used: false },
      { used: true },
    );

    const token = randomBytes(32).toString('hex');
    const expiresAt = new Date();
    expiresAt.setHours(expiresAt.getHours() + 24); // 24 hours expiry

    const verificationToken = new this.emailVerificationTokenModel({
      userId,
      token,
      expiresAt,
    });

    await verificationToken.save();
    return token;
  }

  private async createPasswordResetToken(userId: string): Promise<string> {
    // Invalidate any existing tokens
    await this.passwordResetTokenModel.updateMany(
      { userId, used: false },
      { used: true },
    );

    const token = randomBytes(32).toString('hex');
    const expiresAt = new Date();
    expiresAt.setHours(expiresAt.getHours() + 1); // 1 hour expiry

    const resetToken = new this.passwordResetTokenModel({
      userId,
      token,
      expiresAt,
    });

    await resetToken.save();
    return token;
  }

  // Admin methods
  async getInstructors(query: any) {
    return this.userService.getInstructors(query);
  }

  async updateInstructorStatus(instructorId: string, status: string) {
    return this.userService.updateInstructorStatus(instructorId, status);
  }

  async getInstructorsCount() {
    return this.userService.getInstructorsCount();
  }

  async getStudentsCount() {
    return this.userService.getStudentsCount();
  }
}
