import { IsEnum, IsOptional, IsString } from 'class-validator';

export enum PayoutStatus {
  REQUESTED = 'requested',
  APPROVED = 'approved',
  REJECTED = 'rejected',
  PAID = 'paid',
}

export class UpdatePayoutRequestDto {
  @IsEnum(PayoutStatus)
  status: PayoutStatus;

  @IsOptional()
  @IsString()
  adminNote?: string;
}
