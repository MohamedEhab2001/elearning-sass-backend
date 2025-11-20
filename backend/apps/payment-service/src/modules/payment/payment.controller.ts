import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { PaymentService } from './payment.service';
import { CommissionService } from '../commission/commission.service';
import { PayoutService } from '../payout/payout.service';
import { PAYMENT_PATTERNS } from '@app/messaging';

@Controller()
export class PaymentController {
  constructor(
    private readonly paymentService: PaymentService,
    private readonly commissionService: CommissionService,
    private readonly payoutService: PayoutService,
  ) {}

  // Financial Overview
  @MessagePattern(PAYMENT_PATTERNS.ADMIN_GET_FINANCIAL_OVERVIEW)
  async adminGetFinancialOverview() {
    return this.paymentService.getFinancialOverview();
  }

  // Commission Tiers
  @MessagePattern(PAYMENT_PATTERNS.ADMIN_GET_COMMISSION_TIERS)
  async adminGetCommissionTiers() {
    return this.commissionService.getCommissionTiers();
  }

  @MessagePattern(PAYMENT_PATTERNS.ADMIN_CREATE_COMMISSION_TIER)
  async adminCreateCommissionTier(@Payload() data: any) {
    return this.commissionService.createCommissionTier(data);
  }

  @MessagePattern(PAYMENT_PATTERNS.ADMIN_UPDATE_COMMISSION_TIER)
  async adminUpdateCommissionTier(@Payload() data: { tierId: string; [key: string]: any }) {
    const { tierId, ...updateData } = data;
    return this.commissionService.updateCommissionTier(tierId, updateData);
  }

  @MessagePattern(PAYMENT_PATTERNS.ADMIN_DELETE_COMMISSION_TIER)
  async adminDeleteCommissionTier(@Payload() data: { tierId: string }) {
    await this.commissionService.deleteCommissionTier(data.tierId);
    return { message: 'Commission tier deleted successfully' };
  }

  // Payout Requests
  @MessagePattern(PAYMENT_PATTERNS.ADMIN_GET_PAYOUT_REQUESTS)
  async adminGetPayoutRequests(@Payload() query: any) {
    return this.payoutService.getPayoutRequests(query);
  }

  @MessagePattern(PAYMENT_PATTERNS.ADMIN_UPDATE_PAYOUT_REQUEST)
  async adminUpdatePayoutRequest(@Payload() data: { payoutRequestId: string; status: string; adminNote?: string }) {
    const { payoutRequestId, ...updateData } = data;
    return this.payoutService.updatePayoutRequest(payoutRequestId, updateData as any);
  }
}
