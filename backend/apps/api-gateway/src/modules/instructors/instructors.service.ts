import { Injectable, Inject } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { firstValueFrom } from 'rxjs';
import { SERVICES } from '@app/messaging';
import {
  InstructorBalanceDto,
  GetTransactionsQueryDto,
  GetTransactionsResponseDto,
  CreatePayoutRequestDto,
  PayoutRequestDto,
  GetPayoutRequestsQueryDto,
  GetPayoutRequestsResponseDto,
  UpdatePayoutRequestDto,
} from '@app/common';

@Injectable()
export class InstructorsService {
  constructor(
    @Inject(SERVICES.PAYMENT_SERVICE) private paymentClient: ClientProxy,
  ) {}

  /**
   * Get instructor balance
   */
  async getInstructorBalance(
    instructorId: string,
    tenantId: string,
  ): Promise<InstructorBalanceDto> {
    return firstValueFrom(
      this.paymentClient.send(
        { cmd: 'payment.get_instructor_balance' },
        { instructorId, tenantId },
      ),
    );
  }

  /**
   * Get instructor transactions
   */
  async getInstructorTransactions(
    instructorId: string,
    tenantId: string,
    query: GetTransactionsQueryDto,
  ): Promise<GetTransactionsResponseDto> {
    return firstValueFrom(
      this.paymentClient.send(
        { cmd: 'payment.get_instructor_transactions' },
        { instructorId, tenantId, query },
      ),
    );
  }

  /**
   * Create payout request
   */
  async createPayoutRequest(
    instructorId: string,
    tenantId: string,
    createPayoutDto: CreatePayoutRequestDto,
  ): Promise<PayoutRequestDto> {
    return firstValueFrom(
      this.paymentClient.send(
        { cmd: 'payment.create_payout_request' },
        {
          instructorId,
          tenantId,
          amount: createPayoutDto.amount,
          currency: createPayoutDto.currency,
          payoutMethod: createPayoutDto.payoutMethod,
          note: createPayoutDto.note,
        },
      ),
    );
  }

  /**
   * Get instructor payout requests
   */
  async getInstructorPayoutRequests(
    instructorId: string,
    tenantId: string,
    query: GetPayoutRequestsQueryDto,
  ): Promise<GetPayoutRequestsResponseDto> {
    return firstValueFrom(
      this.paymentClient.send(
        { cmd: 'payment.get_instructor_payout_requests' },
        { instructorId, tenantId, query },
      ),
    );
  }

  /**
   * Get all payout requests (admin only)
   */
  async getAllPayoutRequests(
    query: GetPayoutRequestsQueryDto,
  ): Promise<GetPayoutRequestsResponseDto> {
    return firstValueFrom(
      this.paymentClient.send(
        { cmd: 'payment.get_all_payout_requests' },
        { query },
      ),
    );
  }

  /**
   * Update payout request status (admin only)
   */
  async updatePayoutRequestStatus(
    payoutRequestId: string,
    updatePayoutDto: UpdatePayoutRequestDto,
  ): Promise<PayoutRequestDto> {
    return firstValueFrom(
      this.paymentClient.send(
        { cmd: 'payment.update_payout_request_status' },
        {
          payoutRequestId,
          status: updatePayoutDto.status,
          adminNote: updatePayoutDto.adminNote,
        },
      ),
    );
  }
}
