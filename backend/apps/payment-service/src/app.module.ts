import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { AppConfigModule, AppConfigService } from '@app/config';
import { PaymentModule } from './modules/payment/payment.module';

// TODO: Future implementations:
// - Payment processing (Stripe integration)
// - Subscription management
// - Payment plans and pricing
// - Instructor balance tracking

@Module({
  imports: [
    AppConfigModule,
    MongooseModule.forRootAsync({
      imports: [AppConfigModule],
      useFactory: (configService: AppConfigService) => ({
        uri: configService.database.uri,
      }),
      inject: [AppConfigService],
    }),
    PaymentModule,
  ],
})
export class AppModule {}
