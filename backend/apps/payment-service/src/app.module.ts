import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { AppConfigModule, AppConfigService } from '@app/config';
import { PaymentModule } from './modules/payment/payment.module';
import { CheckoutModule } from './checkout/checkout.module';
import { TransactionModule } from './transaction/transaction.module';
import { BalanceModule } from './balance/balance.module';
import { PayoutModule } from './payout/payout.module';
import { CommissionModule } from './commission/commission.module';
import { WebhookModule } from './webhook/webhook.module';

/**
 * Payment Service - Handles payment processing and financial operations
 *
 * This service manages:
 * - Payment processing (Stripe, PayMob integration)
 * - Transaction tracking
 * - Commission calculations
 * - Instructor balance management
 * - Payout requests
 * - Subscription management
 * - Admin financial operations
 *
 * Integration points:
 * - Works with course-service for course purchases
 * - Works with instructor-service for instructor payouts
 * - Webhook handlers for payment gateway events
 */
@Module({
  imports: [
    AppConfigModule,
    MongooseModule.forRootAsync({
      imports: [AppConfigModule],
      useFactory: (configService: AppConfigService) => {
        const mongoUri = configService.get('MONGO_URI_PAYMENT') || configService.database.uri;
        return {
          uri: mongoUri,
        };
      },
      inject: [AppConfigService],
    }),
    PaymentModule,
    CheckoutModule,
    TransactionModule,
    BalanceModule,
    PayoutModule,
    CommissionModule,
    WebhookModule,
  ],
})
export class AppModule {}
