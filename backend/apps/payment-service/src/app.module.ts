import { Module } from '@nestjs/common';
import { AppConfigModule } from '@app/config';

// TODO: Implement payment service functionality
// This service will handle:
// - Payment processing (Stripe integration)
// - Subscription management
// - Payment plans and pricing
// - Transaction history
// - Revenue sharing between platform and instructors

@Module({
  imports: [AppConfigModule],
})
export class AppModule {}
