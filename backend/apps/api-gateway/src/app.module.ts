import { Module, MiddlewareConsumer, NestModule } from '@nestjs/common';
import { APP_GUARD } from '@nestjs/core';
import { ThrottlerModule, ThrottlerGuard } from '@nestjs/throttler';
import { AppConfigModule } from '@app/config';
import { MessagingModule } from '@app/messaging';
import { LoggerModule } from '@app/logger';
import { JwtAuthGuard, RolesGuard } from '@app/common';
import { AuthModule } from './modules/auth/auth.module';
import { AdminModule } from './modules/admin/admin.module';
import { TenantModule } from './modules/tenant/tenant.module';
import { PublicModule } from './modules/public/public.module';
import { InstructorModule } from './modules/instructor/instructor.module';
import { CourseModule } from './modules/course/course.module';
import { UiConfigModule } from './modules/ui-config/ui-config.module';
import { PaymentsModule } from './modules/payments/payments.module';
import { InstructorsModule } from './modules/instructors/instructors.module';
import { StudentProgressModule } from './modules/student-progress/student-progress.module';
import { InstructorAnalyticsModule } from './modules/instructor-analytics/instructor-analytics.module';
import { HealthController } from './health/health.controller';
import { CorrelationIdMiddleware } from './middleware/correlation-id.middleware';

@Module({
  imports: [
    AppConfigModule,
    MessagingModule,
    LoggerModule,
    ThrottlerModule.forRoot([{
      ttl: Number(process.env.RATE_LIMIT_WINDOW_MS) / 1000 || 60,
      limit: Number(process.env.RATE_LIMIT_MAX) || 100,
    }]),
    AuthModule,
    AdminModule,
    TenantModule,
    PublicModule,
    InstructorModule,
    CourseModule,
    UiConfigModule,
    PaymentsModule,
    InstructorsModule,
    StudentProgressModule,
    InstructorAnalyticsModule,
    // Future modules:
    // NotificationModule,
  ],
  controllers: [HealthController],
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
    {
      // Apply rate limiting globally
      provide: APP_GUARD,
      useClass: ThrottlerGuard,
    },
  ],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(CorrelationIdMiddleware).forRoutes('*');
  }
}
