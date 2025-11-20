import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { PayoutRequest, PayoutRequestDocument, PayoutStatus } from '../../schemas/payout-request.schema';

@Injectable()
export class PayoutService {
  constructor(
    @InjectModel(PayoutRequest.name) private payoutRequestModel: Model<PayoutRequestDocument>,
  ) {}

  async getPayoutRequests(query: { page?: number; limit?: number; status?: string }) {
    const page = query.page || 1;
    const limit = query.limit || 10;
    const skip = (page - 1) * limit;

    const filter: any = {};
    if (query.status) {
      filter.status = query.status;
    }

    const [items, total] = await Promise.all([
      this.payoutRequestModel
        .find(filter)
        .skip(skip)
        .limit(limit)
        .sort({ requestedAt: -1 })
        .lean(),
      this.payoutRequestModel.countDocuments(filter),
    ]);

    return { items, total, page, limit };
  }

  async updatePayoutRequest(
    payoutRequestId: string,
    data: { status: PayoutStatus; adminNote?: string },
  ): Promise<PayoutRequestDocument> {
    const payoutRequest = await this.payoutRequestModel.findById(payoutRequestId);

    if (!payoutRequest) {
      throw new NotFoundException('Payout request not found');
    }

    // Validate state transitions
    if (payoutRequest.status === PayoutStatus.PAID) {
      throw new BadRequestException('Cannot modify a payout that has already been paid');
    }

    const updateData: any = {
      status: data.status,
      adminNote: data.adminNote,
    };

    // Set processedAt timestamp when changing status from requested
    if (payoutRequest.status === PayoutStatus.REQUESTED && data.status !== PayoutStatus.REQUESTED) {
      updateData.processedAt = new Date();
    }

    const updatedRequest = await this.payoutRequestModel.findByIdAndUpdate(
      payoutRequestId,
      { $set: updateData },
      { new: true },
    );

    // TODO: If status is 'paid':
    // - Create a Transaction of type "payout"
    // - Deduct amount from instructor balance
    // - Send notification to instructor

    return updatedRequest!;
  }
}
