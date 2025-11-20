import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Transaction, TransactionDocument, TransactionStatus, TransactionType } from '../../schemas/transaction.schema';
import { PayoutRequest, PayoutRequestDocument } from '../../schemas/payout-request.schema';

@Injectable()
export class PaymentService {
  constructor(
    @InjectModel(Transaction.name) private transactionModel: Model<TransactionDocument>,
    @InjectModel(PayoutRequest.name) private payoutRequestModel: Model<PayoutRequestDocument>,
  ) {}

  async getFinancialOverview() {
    // Calculate total revenue from completed course purchases
    const revenueResult = await this.transactionModel.aggregate([
      {
        $match: {
          type: TransactionType.COURSE_PURCHASE,
          status: TransactionStatus.COMPLETED,
        },
      },
      {
        $group: {
          _id: null,
          totalRevenue: { $sum: '$amount' },
          totalCommission: { $sum: '$commissionAmount' },
          totalNet: { $sum: '$netAmount' },
        },
      },
    ]);

    // Calculate total payouts
    const payoutResult = await this.payoutRequestModel.aggregate([
      {
        $match: {
          status: 'paid',
        },
      },
      {
        $group: {
          _id: null,
          totalPayouts: { $sum: '$amount' },
        },
      },
    ]);

    const revenue = revenueResult[0] || { totalRevenue: 0, totalCommission: 0, totalNet: 0 };
    const payouts = payoutResult[0] || { totalPayouts: 0 };

    return {
      totalRevenue: revenue.totalRevenue,
      totalCommission: revenue.totalCommission,
      totalNet: revenue.totalNet,
      totalPayouts: payouts.totalPayouts,
      currency: 'EGP',
    };
  }
}
