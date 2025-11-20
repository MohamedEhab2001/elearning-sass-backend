import { IsEnum, IsNotEmpty } from 'class-validator';

export enum TenantStatus {
  ACTIVE = 'active',
  SUSPENDED = 'suspended',
}

export class UpdateTenantStatusDto {
  @IsEnum(TenantStatus)
  @IsNotEmpty()
  status: TenantStatus;
}
