import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import {
  PayoutService,
  GetPayoutRequestsQuery,
} from './payout.service';
import { PayoutRequestStatus } from '../schemas/payout-request.schema';

@Controller()
export class PayoutController {
  constructor(private readonly payoutService: PayoutService) {}

  @MessagePattern({ cmd: 'payment.create_payout_request' })
  async createPayoutRequest(
    @Payload()
    data: {
      instructorId: string;
      tenantId: string;
      amount: number;
      currency: string;
      payoutMethod: string;
      note?: string;
    },
  ) {
    return this.payoutService.createPayoutRequest(
      data.instructorId,
      data.tenantId,
      data.amount,
      data.currency,
      data.payoutMethod,
      data.note,
    );
  }

  @MessagePattern({ cmd: 'payment.get_instructor_payout_requests' })
  async getInstructorPayoutRequests(
    @Payload()
    data: {
      instructorId: string;
      tenantId: string;
      query?: GetPayoutRequestsQuery;
    },
  ) {
    return this.payoutService.getInstructorPayoutRequests(
      data.instructorId,
      data.tenantId,
      data.query,
    );
  }

  @MessagePattern({ cmd: 'payment.get_all_payout_requests' })
  async getAllPayoutRequests(
    @Payload() data: { query?: GetPayoutRequestsQuery },
  ) {
    return this.payoutService.getAllPayoutRequests(data.query);
  }

  @MessagePattern({ cmd: 'payment.update_payout_request_status' })
  async updatePayoutRequestStatus(
    @Payload()
    data: {
      payoutRequestId: string;
      status: PayoutRequestStatus;
      adminNote?: string;
    },
  ) {
    return this.payoutService.updatePayoutRequestStatus(
      data.payoutRequestId,
      data.status,
      data.adminNote,
    );
  }

  @MessagePattern({ cmd: 'payment.get_payout_request_by_id' })
  async getPayoutRequestById(
    @Payload() data: { payoutRequestId: string },
  ) {
    return this.payoutService.getPayoutRequestById(data.payoutRequestId);
  }
}
