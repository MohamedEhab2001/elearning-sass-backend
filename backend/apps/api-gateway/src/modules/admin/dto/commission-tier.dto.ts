import { IsNumber, IsBoolean, IsOptional, IsString, Min, Max } from 'class-validator';

export class CreateCommissionTierDto {
  @IsOptional()
  @IsString()
  tenantId?: string;

  @IsNumber()
  @Min(0)
  minMonthlySales: number;

  @IsOptional()
  @IsNumber()
  @Min(0)
  maxMonthlySales?: number;

  @IsNumber()
  @Min(0)
  @Max(1)
  commissionRate: number;

  @IsBoolean()
  isDefault: boolean;
}

export class UpdateCommissionTierDto {
  @IsOptional()
  @IsNumber()
  @Min(0)
  minMonthlySales?: number;

  @IsOptional()
  @IsNumber()
  @Min(0)
  maxMonthlySales?: number;

  @IsOptional()
  @IsNumber()
  @Min(0)
  @Max(1)
  commissionRate?: number;

  @IsOptional()
  @IsBoolean()
  isDefault?: boolean;
}
