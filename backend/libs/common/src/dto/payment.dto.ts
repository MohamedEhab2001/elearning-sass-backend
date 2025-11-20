import {
  IsString,
  IsNumber,
  IsEnum,
  IsOptional,
  IsNotEmpty,
  Min,
  IsUrl,
  IsDateString,
  IsObject,
} from 'class-validator';

// Enums
export enum PaymentProvider {
  PAYMOB = 'paymob',
  STRIPE = 'stripe',
}

export enum CheckoutSessionStatus {
  PENDING = 'pending',
  PAID = 'paid',
  FAILED = 'failed',
  EXPIRED = 'expired',
}

export enum TransactionType {
  COURSE_PURCHASE = 'course_purchase',
  PAYOUT = 'payout',
  REFUND = 'refund',
}

export enum TransactionStatus {
  PENDING = 'pending',
  COMPLETED = 'completed',
  FAILED = 'failed',
}

export enum PayoutRequestStatus {
  REQUESTED = 'requested',
  APPROVED = 'approved',
  REJECTED = 'rejected',
  PAID = 'paid',
}

// ==========================================
// CHECKOUT DTOs
// ==========================================

export class CreateCheckoutSessionDto {
  @IsString()
  @IsNotEmpty()
  courseId: string;

  @IsEnum(PaymentProvider)
  @IsOptional()
  provider?: PaymentProvider = PaymentProvider.PAYMOB;

  @IsUrl()
  @IsOptional()
  successReturnUrl?: string;

  @IsUrl()
  @IsOptional()
  cancelReturnUrl?: string;
}

export class CheckoutSessionResponseDto {
  checkoutSessionId: string;
  redirectUrl?: string;
  status: CheckoutSessionStatus;
  amount: number;
  currency: string;
}

export class GetCheckoutSessionStatusDto {
  sessionId: string;
  status: CheckoutSessionStatus;
  amount: number;
  currency: string;
  provider: PaymentProvider;
  createdAt: Date;
  updatedAt: Date;
}

// ==========================================
// TRANSACTION DTOs
// ==========================================

export class TransactionDto {
  id: string;
  tenantId: string;
  instructorId: string;
  studentId?: string;
  courseId?: string;
  type: TransactionType;
  provider: string;
  providerTransactionId?: string;
  grossAmount: number;
  currency: string;
  commissionRate: number;
  commissionAmount: number;
  netAmount: number;
  status: TransactionStatus;
  createdAt: Date;
  updatedAt: Date;
  metadata?: Record<string, any>;
}

export class GetTransactionsQueryDto {
  @IsOptional()
  @IsNumber()
  @Min(1)
  page?: number = 1;

  @IsOptional()
  @IsNumber()
  @Min(1)
  limit?: number = 20;

  @IsOptional()
  @IsEnum(TransactionType)
  type?: TransactionType;

  @IsOptional()
  @IsEnum(TransactionStatus)
  status?: TransactionStatus;

  @IsOptional()
  @IsDateString()
  startDate?: string;

  @IsOptional()
  @IsDateString()
  endDate?: string;
}

export class GetTransactionsResponseDto {
  transactions: TransactionDto[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

// ==========================================
// BALANCE DTOs
// ==========================================

export class InstructorBalanceDto {
  instructorId: string;
  tenantId: string;
  availableAmount: number;
  pendingAmount: number;
  currency: string;
  updatedAt: Date;
}

// ==========================================
// PAYOUT DTOs
// ==========================================

export class CreatePayoutRequestDto {
  @IsNumber()
  @Min(1)
  @IsNotEmpty()
  amount: number;

  @IsString()
  @IsNotEmpty()
  currency: string;

  @IsString()
  @IsNotEmpty()
  payoutMethod: string;

  @IsString()
  @IsOptional()
  note?: string;
}

export class PayoutRequestDto {
  id: string;
  instructorId: string;
  tenantId: string;
  amount: number;
  currency: string;
  status: PayoutRequestStatus;
  requestedAt: Date;
  processedAt?: Date;
  adminNote?: string;
  payoutMethod?: string;
}

export class GetPayoutRequestsQueryDto {
  @IsOptional()
  @IsNumber()
  @Min(1)
  page?: number = 1;

  @IsOptional()
  @IsNumber()
  @Min(1)
  limit?: number = 20;

  @IsOptional()
  @IsEnum(PayoutRequestStatus)
  status?: PayoutRequestStatus;
}

export class GetPayoutRequestsResponseDto {
  payoutRequests: PayoutRequestDto[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export class UpdatePayoutRequestDto {
  @IsEnum(PayoutRequestStatus)
  @IsNotEmpty()
  status: PayoutRequestStatus;

  @IsString()
  @IsOptional()
  adminNote?: string;
}

// ==========================================
// WEBHOOK DTOs
// ==========================================

export class PaymobWebhookDto {
  @IsObject()
  @IsNotEmpty()
  obj: any;

  @IsString()
  @IsOptional()
  type?: string;
}

export class StripeWebhookDto {
  @IsObject()
  @IsNotEmpty()
  data: any;

  @IsString()
  @IsNotEmpty()
  type: string;
}

// ==========================================
// COMMISSION DTOs
// ==========================================

export class CommissionTierDto {
  id: string;
  tenantId?: string;
  minMonthlySales: number;
  maxMonthlySales?: number;
  commissionRate: number;
  isDefault: boolean;
}
