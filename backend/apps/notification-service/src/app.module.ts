import { Module } from '@nestjs/common';
import { AppConfigModule } from '@app/config';

// TODO: Implement notification service functionality
// This service will handle:
// - Email notifications (welcome, verification, password reset)
// - In-app notifications
// - SMS notifications (optional)
// - Push notifications (optional)
// - Email templates
// - Notification preferences per user

@Module({
  imports: [AppConfigModule],
})
export class AppModule {}
