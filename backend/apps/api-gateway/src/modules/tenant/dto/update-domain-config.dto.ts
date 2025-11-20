import { IsString, IsOptional, Matches, ValidateIf } from 'class-validator';

export class UpdateDomainConfigDto {
  @IsString()
  @IsOptional()
  @Matches(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, {
    message: 'Subdomain must be lowercase, alphanumeric, and can contain hyphens',
  })
  subdomain?: string;

  @IsString()
  @IsOptional()
  @Matches(/^(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z0-9][a-z0-9-]{0,61}[a-z0-9]$/, {
    message: 'Custom domain must be a valid domain name',
  })
  customDomain?: string;

  @ValidateIf(o => !o.subdomain && !o.customDomain)
  @IsString({ message: 'At least one of subdomain or customDomain must be provided' })
  _atLeastOne?: string;
}
