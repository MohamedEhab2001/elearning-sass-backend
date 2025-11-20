import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { PayoutService } from './payout.service';
import { PayoutController } from './payout.controller';
import {
  PayoutRequest,
  PayoutRequestSchema,
} from '../schemas/payout-request.schema';
import { BalanceModule } from '../balance/balance.module';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: PayoutRequest.name, schema: PayoutRequestSchema },
    ]),
    BalanceModule,
  ],
  controllers: [PayoutController],
  providers: [PayoutService],
  exports: [PayoutService],
})
export class PayoutModule {}
