import {
  Injectable,
  Logger,
  BadRequestException,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import {
  PayoutRequest,
  PayoutRequestDocument,
  PayoutRequestStatus,
} from '../schemas/payout-request.schema';
import { BalanceService } from '../balance/balance.service';

export interface GetPayoutRequestsQuery {
  page?: number;
  limit?: number;
  status?: PayoutRequestStatus;
}

@Injectable()
export class PayoutService {
  private readonly logger = new Logger(PayoutService.name);

  constructor(
    @InjectModel(PayoutRequest.name)
    private payoutRequestModel: Model<PayoutRequestDocument>,
    private readonly balanceService: BalanceService,
  ) {}

  /**
   * Create a payout request
   */
  async createPayoutRequest(
    instructorId: string,
    tenantId: string,
    amount: number,
    currency: string,
    payoutMethod: string,
    note?: string,
  ): Promise<PayoutRequest> {
    try {
      // Check if instructor has sufficient balance
      const balance = await this.balanceService.getBalance(
        instructorId,
        tenantId,
      );

      if (balance.availableAmount < amount) {
        throw new BadRequestException(
          `Insufficient balance. Available: ${balance.availableAmount} ${currency}, Requested: ${amount} ${currency}`,
        );
      }

      // Create payout request
      const payoutRequest = await this.payoutRequestModel.create({
        instructorId,
        tenantId,
        amount,
        currency,
        status: PayoutRequestStatus.REQUESTED,
        requestedAt: new Date(),
        payoutMethod,
        metadata: {
          note,
        },
      });

      this.logger.log(
        `Payout request created: ${payoutRequest._id} for instructor ${instructorId}`,
      );

      // TODO: Optionally lock the amount in pending state
      // await this.balanceService.lockAmount(instructorId, tenantId, amount);

      return payoutRequest;
    } catch (error) {
      this.logger.error('Error creating payout request', error);
      throw error;
    }
  }

  /**
   * Get payout requests for an instructor
   */
  async getInstructorPayoutRequests(
    instructorId: string,
    tenantId: string,
    query: GetPayoutRequestsQuery = {},
  ): Promise<{
    payoutRequests: PayoutRequest[];
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  }> {
    const { page = 1, limit = 20, status } = query;

    const filter: any = {
      instructorId,
      tenantId,
    };

    if (status) {
      filter.status = status;
    }

    const skip = (page - 1) * limit;

    const [payoutRequests, total] = await Promise.all([
      this.payoutRequestModel
        .find(filter)
        .sort({ requestedAt: -1 })
        .skip(skip)
        .limit(limit)
        .exec(),
      this.payoutRequestModel.countDocuments(filter).exec(),
    ]);

    const totalPages = Math.ceil(total / limit);

    return {
      payoutRequests,
      total,
      page,
      limit,
      totalPages,
    };
  }

  /**
   * Get all payout requests (admin)
   */
  async getAllPayoutRequests(
    query: GetPayoutRequestsQuery = {},
  ): Promise<{
    payoutRequests: PayoutRequest[];
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  }> {
    const { page = 1, limit = 20, status } = query;

    const filter: any = {};

    if (status) {
      filter.status = status;
    }

    const skip = (page - 1) * limit;

    const [payoutRequests, total] = await Promise.all([
      this.payoutRequestModel
        .find(filter)
        .sort({ requestedAt: -1 })
        .skip(skip)
        .limit(limit)
        .exec(),
      this.payoutRequestModel.countDocuments(filter).exec(),
    ]);

    const totalPages = Math.ceil(total / limit);

    return {
      payoutRequests,
      total,
      page,
      limit,
      totalPages,
    };
  }

  /**
   * Update payout request status (admin)
   */
  async updatePayoutRequestStatus(
    payoutRequestId: string,
    status: PayoutRequestStatus,
    adminNote?: string,
  ): Promise<PayoutRequest> {
    const payoutRequest = await this.payoutRequestModel
      .findById(payoutRequestId)
      .exec();

    if (!payoutRequest) {
      throw new NotFoundException(
        `Payout request ${payoutRequestId} not found`,
      );
    }

    const oldStatus = payoutRequest.status;
    payoutRequest.status = status;
    payoutRequest.processedAt = new Date();

    if (adminNote) {
      payoutRequest.adminNote = adminNote;
    }

    await payoutRequest.save();

    this.logger.log(
      `Payout request ${payoutRequestId} status updated from ${oldStatus} to ${status}`,
    );

    // If payout is approved or paid, deduct from balance
    if (
      status === PayoutRequestStatus.PAID &&
      oldStatus !== PayoutRequestStatus.PAID
    ) {
      await this.balanceService.deductFromBalance(
        payoutRequest.instructorId,
        payoutRequest.tenantId,
        payoutRequest.amount,
      );
      this.logger.log(
        `Deducted ${payoutRequest.amount} from instructor ${payoutRequest.instructorId} balance`,
      );
    }

    // TODO: If rejected, unlock the amount if it was locked

    return payoutRequest;
  }

  /**
   * Get payout request by ID
   */
  async getPayoutRequestById(
    payoutRequestId: string,
  ): Promise<PayoutRequest | null> {
    return this.payoutRequestModel.findById(payoutRequestId).exec();
  }
}
