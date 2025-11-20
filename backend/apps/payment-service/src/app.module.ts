import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { AppConfigModule, AppConfigService } from '@app/config';
import { CheckoutModule } from './checkout/checkout.module';
import { TransactionModule } from './transaction/transaction.module';
import { BalanceModule } from './balance/balance.module';
import { PayoutModule } from './payout/payout.module';
import { CommissionModule } from './commission/commission.module';
import { WebhookModule } from './webhook/webhook.module';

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
    CheckoutModule,
    TransactionModule,
    BalanceModule,
    PayoutModule,
    CommissionModule,
    WebhookModule,
  ],
})
export class AppModule {}
