import { Module } from '@nestjs/common';
import { APP_GUARD } from '@nestjs/core';
import { AppConfigModule } from '@app/config';
import { MessagingModule } from '@app/messaging';
import { JwtAuthGuard } from '@app/common';
import { AuthModule } from './modules/auth/auth.module';
import { TenantModule } from './modules/tenant/tenant.module';
import { AdminModule } from './modules/admin/admin.module';
import { PublicModule } from './modules/public/public.module';

@Module({
  imports: [
    AppConfigModule,
    MessagingModule,
    AuthModule,
    TenantModule,
    AdminModule,
    PublicModule,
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
  ],
})
export class AppModule {}
