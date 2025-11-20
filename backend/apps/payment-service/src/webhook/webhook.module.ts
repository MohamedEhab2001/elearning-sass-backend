import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { WebhookService } from './webhook.service';
import { WebhookController } from './webhook.controller';
import { PaymobClientService } from './paymob-client.service';
import { StripeClientService } from './stripe-client.service';
import {
  CheckoutSession,
  CheckoutSessionSchema,
} from '../schemas/checkout-session.schema';
import {
  Transaction,
  TransactionSchema,
} from '../schemas/transaction.schema';
import { CommissionModule } from '../commission/commission.module';
import { BalanceModule } from '../balance/balance.module';
import { AppConfigModule } from '@app/config';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: CheckoutSession.name, schema: CheckoutSessionSchema },
      { name: Transaction.name, schema: TransactionSchema },
    ]),
    AppConfigModule,
    CommissionModule,
    BalanceModule,
  ],
  controllers: [WebhookController],
  providers: [WebhookService, PaymobClientService, StripeClientService],
  exports: [WebhookService, PaymobClientService, StripeClientService],
})
export class WebhookModule {}
