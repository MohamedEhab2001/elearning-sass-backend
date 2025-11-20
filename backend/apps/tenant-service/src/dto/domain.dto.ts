import { IsString, IsNotEmpty, IsEnum, IsOptional } from 'class-validator';

export class CreateDomainDto {
  @IsString()
  @IsNotEmpty()
  domain: string;

  @IsString()
  @IsNotEmpty()
  tenantId: string;

  @IsString()
  @IsNotEmpty()
  instructorId: string;
}

export class VerifyDomainDto {
  @IsString()
  @IsNotEmpty()
  domain: string;
}

export class UpdateDomainStatusDto {
  @IsString()
  @IsNotEmpty()
  domain: string;

  @IsEnum(['pending', 'verified', 'failed'])
  @IsNotEmpty()
  status: string;

  @IsString()
  @IsOptional()
  failureReason?: string;
}
