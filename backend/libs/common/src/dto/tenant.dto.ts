import { IsString, IsNotEmpty, IsOptional, IsBoolean, IsEnum, ValidateNested, IsMongoId } from 'class-validator';
import { Type } from 'class-transformer';

// Tenant DTOs
export class BrandingDto {
  @IsString()
  @IsOptional()
  primaryColor?: string;

  @IsString()
  @IsOptional()
  secondaryColor?: string;

  @IsString()
  @IsOptional()
  accentColor?: string;

  @IsString()
  @IsOptional()
  logoUrl?: string;
}

export class DomainConfigDto {
  @IsString()
  @IsOptional()
  customDomain?: string;

  @IsString()
  @IsOptional()
  subdomain?: string;
}

export class CreateTenantDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsString()
  @IsNotEmpty()
  slug: string;

  @IsString()
  @IsNotEmpty()
  ownerUserId: string;

  @ValidateNested()
  @Type(() => BrandingDto)
  @IsOptional()
  branding?: BrandingDto;

  @ValidateNested()
  @Type(() => DomainConfigDto)
  @IsOptional()
  domainConfig?: DomainConfigDto;

  @IsString()
  @IsOptional()
  plan?: string;

  @IsBoolean()
  @IsOptional()
  isActive?: boolean;
}

export class UpdateTenantDto {
  @IsString()
  @IsOptional()
  name?: string;

  @IsString()
  @IsOptional()
  slug?: string;

  @ValidateNested()
  @Type(() => BrandingDto)
  @IsOptional()
  branding?: BrandingDto;

  @ValidateNested()
  @Type(() => DomainConfigDto)
  @IsOptional()
  domainConfig?: DomainConfigDto;

  @IsString()
  @IsOptional()
  plan?: string;

  @IsBoolean()
  @IsOptional()
  isActive?: boolean;
}

// Instructor DTOs
export class SocialLinksDto {
  @IsString()
  @IsOptional()
  facebook?: string;

  @IsString()
  @IsOptional()
  instagram?: string;

  @IsString()
  @IsOptional()
  youtube?: string;

  @IsString()
  @IsOptional()
  website?: string;
}

export class CreateInstructorProfileDto {
  @IsString()
  @IsNotEmpty()
  userId: string;

  @IsMongoId()
  @IsNotEmpty()
  tenantId: string;

  @IsString()
  @IsNotEmpty()
  displayName: string;

  @IsString()
  @IsOptional()
  bio?: string;

  @IsString()
  @IsOptional()
  avatarUrl?: string;

  @ValidateNested()
  @Type(() => SocialLinksDto)
  @IsOptional()
  socialLinks?: SocialLinksDto;
}

export class UpdateInstructorProfileDto {
  @IsString()
  @IsOptional()
  displayName?: string;

  @IsString()
  @IsOptional()
  bio?: string;

  @IsString()
  @IsOptional()
  avatarUrl?: string;

  @ValidateNested()
  @Type(() => SocialLinksDto)
  @IsOptional()
  socialLinks?: SocialLinksDto;
}
