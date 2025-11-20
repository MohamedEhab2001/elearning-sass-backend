import { Module } from '@nestjs/common';
import { APP_GUARD } from '@nestjs/core';
import { AppConfigModule } from '@app/config';
import { MessagingModule } from '@app/messaging';
import { JwtAuthGuard, RolesGuard } from '@app/common';
import { AuthModule } from './modules/auth/auth.module';
import { AdminModule } from './modules/admin/admin.module';

@Module({
  imports: [
    AppConfigModule,
    MessagingModule,
    AuthModule,
    AdminModule,
    // Future modules will be added here:
    // InstructorModule,
    // CourseModule,
    // PaymentModule,
    // UIConfigModule,
  ],
  providers: [
    {
      // Apply JWT authentication globally
      // Routes can opt-out using @Public() decorator
      provide: APP_GUARD,
      useClass: JwtAuthGuard,
    },
    {
      // Apply role-based access control globally
      provide: APP_GUARD,
      useClass: RolesGuard,
    },
  ],
})
export class AppModule {}
