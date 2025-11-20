import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { AuthService } from './auth.service';
import {
  RegisterDto,
  LoginDto,
  RefreshTokenDto,
  RequestEmailVerificationDto,
  VerifyEmailDto,
  RequestPasswordResetDto,
  ResetPasswordDto,
} from '@app/common';
import { AUTH_PATTERNS } from '@app/messaging';

@Controller()
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @MessagePattern(AUTH_PATTERNS.REGISTER)
  async register(@Payload() registerDto: RegisterDto) {
    return this.authService.register(registerDto);
  }

  @MessagePattern(AUTH_PATTERNS.LOGIN)
  async login(@Payload() loginDto: LoginDto) {
    return this.authService.login(loginDto);
  }

  @MessagePattern(AUTH_PATTERNS.REFRESH_TOKEN)
  async refreshToken(@Payload() refreshTokenDto: RefreshTokenDto) {
    return this.authService.refreshToken(refreshTokenDto);
  }

  @MessagePattern(AUTH_PATTERNS.GET_CURRENT_USER)
  async getCurrentUser(@Payload() userId: string) {
    return this.authService.getCurrentUser(userId);
  }

  @MessagePattern(AUTH_PATTERNS.VERIFY_EMAIL_REQUEST)
  async requestEmailVerification(@Payload() dto: RequestEmailVerificationDto) {
    return this.authService.requestEmailVerification(dto);
  }

  @MessagePattern(AUTH_PATTERNS.VERIFY_EMAIL)
  async verifyEmail(@Payload() dto: VerifyEmailDto) {
    return this.authService.verifyEmail(dto);
  }

  @MessagePattern(AUTH_PATTERNS.PASSWORD_RESET_REQUEST)
  async requestPasswordReset(@Payload() dto: RequestPasswordResetDto) {
    return this.authService.requestPasswordReset(dto);
  }

  @MessagePattern(AUTH_PATTERNS.PASSWORD_RESET)
  async resetPassword(@Payload() dto: ResetPasswordDto) {
    return this.authService.resetPassword(dto);
  }

  // Admin endpoints
  @MessagePattern(AUTH_PATTERNS.ADMIN_GET_INSTRUCTORS)
  async adminGetInstructors(@Payload() query: any) {
    return this.authService.getInstructors(query);
  }

  @MessagePattern(AUTH_PATTERNS.ADMIN_UPDATE_INSTRUCTOR_STATUS)
  async adminUpdateInstructorStatus(@Payload() data: { instructorId: string; status: string }) {
    return this.authService.updateInstructorStatus(data.instructorId, data.status);
  }

  @MessagePattern(AUTH_PATTERNS.ADMIN_GET_INSTRUCTORS_COUNT)
  async adminGetInstructorsCount() {
    return this.authService.getInstructorsCount();
  }

  @MessagePattern(AUTH_PATTERNS.ADMIN_GET_STUDENTS_COUNT)
  async adminGetStudentsCount() {
    return this.authService.getStudentsCount();
  }
}
