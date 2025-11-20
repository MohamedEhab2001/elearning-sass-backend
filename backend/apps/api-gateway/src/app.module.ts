import { Module } from '@nestjs/common';
import { APP_GUARD } from '@nestjs/core';
import { AppConfigModule } from '@app/config';
import { MessagingModule } from '@app/messaging';
import { JwtAuthGuard } from '@app/common';
import { AuthModule } from './modules/auth/auth.module';
import { TenantModule } from './modules/tenant/tenant.module';
import { InstructorModule } from './modules/instructor/instructor.module';
import { CourseModule } from './modules/course/course.module';

@Module({
  imports: [
    AppConfigModule,
    MessagingModule,
    AuthModule,
    TenantModule,
    InstructorModule,
    CourseModule,
    // Future modules:
    // PaymentModule,
    // UIConfigModule,
    // NotificationModule,
  ],
  providers: [
    {
      // Apply JWT authentication globally
      // Routes can opt-out using @Public() decorator
      provide: APP_GUARD,
      useClass: JwtAuthGuard,
    },
  ],
})
export class AppModule {}
