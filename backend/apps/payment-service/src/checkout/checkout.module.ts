import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { CheckoutService } from './checkout.service';
import { CheckoutController } from './checkout.controller';
import {
  CheckoutSession,
  CheckoutSessionSchema,
} from '../schemas/checkout-session.schema';
import { WebhookModule } from '../webhook/webhook.module';
import { MessagingModule } from '@app/messaging';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: CheckoutSession.name, schema: CheckoutSessionSchema },
    ]),
    WebhookModule,
    MessagingModule,
  ],
  controllers: [CheckoutController],
  providers: [CheckoutService],
  exports: [CheckoutService],
})
export class CheckoutModule {}
