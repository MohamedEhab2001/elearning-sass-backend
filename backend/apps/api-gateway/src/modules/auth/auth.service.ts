import { Injectable, Inject } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { firstValueFrom } from 'rxjs';
import {
  RegisterDto,
  LoginDto,
  RefreshTokenDto,
  RequestEmailVerificationDto,
  VerifyEmailDto,
  RequestPasswordResetDto,
  ResetPasswordDto,
} from '@app/common';
import { SERVICES, AUTH_PATTERNS } from '@app/messaging';

@Injectable()
export class AuthService {
  constructor(
    @Inject(SERVICES.AUTH_SERVICE) private authClient: ClientProxy,
  ) {}

  async register(registerDto: RegisterDto) {
    // Send message to auth-service and wait for response
    return firstValueFrom(
      this.authClient.send(AUTH_PATTERNS.REGISTER, registerDto),
    );
  }

  async login(loginDto: LoginDto) {
    return firstValueFrom(
      this.authClient.send(AUTH_PATTERNS.LOGIN, loginDto),
    );
  }

  async refreshToken(refreshTokenDto: RefreshTokenDto) {
    return firstValueFrom(
      this.authClient.send(AUTH_PATTERNS.REFRESH_TOKEN, refreshTokenDto),
    );
  }

  async getCurrentUser(userId: string) {
    return firstValueFrom(
      this.authClient.send(AUTH_PATTERNS.GET_CURRENT_USER, userId),
    );
  }

  async requestEmailVerification(dto: RequestEmailVerificationDto) {
    return firstValueFrom(
      this.authClient.send(AUTH_PATTERNS.VERIFY_EMAIL_REQUEST, dto),
    );
  }

  async verifyEmail(dto: VerifyEmailDto) {
    return firstValueFrom(
      this.authClient.send(AUTH_PATTERNS.VERIFY_EMAIL, dto),
    );
  }

  async requestPasswordReset(dto: RequestPasswordResetDto) {
    return firstValueFrom(
      this.authClient.send(AUTH_PATTERNS.PASSWORD_RESET_REQUEST, dto),
    );
  }

  async resetPassword(dto: ResetPasswordDto) {
    return firstValueFrom(
      this.authClient.send(AUTH_PATTERNS.PASSWORD_RESET, dto),
    );
  }
}
