import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { PaymentController } from './payment.controller';
import { PaymentService } from './payment.service';
import { CommissionService } from '../commission/commission.service';
import { PayoutService } from '../payout/payout.service';
import { Transaction, TransactionSchema } from '../../schemas/transaction.schema';
import { CommissionTier, CommissionTierSchema } from '../../schemas/commission-tier.schema';
import { PayoutRequest, PayoutRequestSchema } from '../../schemas/payout-request.schema';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Transaction.name, schema: TransactionSchema },
      { name: CommissionTier.name, schema: CommissionTierSchema },
      { name: PayoutRequest.name, schema: PayoutRequestSchema },
    ]),
  ],
  controllers: [PaymentController],
  providers: [PaymentService, CommissionService, PayoutService],
  exports: [PaymentService, CommissionService, PayoutService],
})
export class PaymentModule {}
