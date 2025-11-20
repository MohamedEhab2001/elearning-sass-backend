import { Module } from '@nestjs/common';
import { APP_GUARD } from '@nestjs/core';
import { AppConfigModule } from '@app/config';
import { MessagingModule } from '@app/messaging';
import { JwtAuthGuard } from '@app/common';
import { AuthModule } from './modules/auth/auth.module';
import { PaymentsModule } from './modules/payments/payments.module';
import { InstructorsModule } from './modules/instructors/instructors.module';

@Module({
  imports: [
    AppConfigModule,
    MessagingModule,
    AuthModule,
    PaymentsModule,
    InstructorsModule,
    // Future modules will be added here:
    // CourseModule,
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
