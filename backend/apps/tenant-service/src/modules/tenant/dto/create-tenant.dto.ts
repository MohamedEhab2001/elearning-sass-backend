import { IsString, IsNotEmpty, IsOptional, IsObject } from 'class-validator';

export class CreateTenantDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsString()
  @IsNotEmpty()
  slug: string;

  @IsString()
  @IsNotEmpty()
  ownerInstructorId: string;

  @IsObject()
  @IsOptional()
  theme?: Record<string, any>;
}
