import { IsString, IsNotEmpty } from 'class-validator';

export class TenantByHostQueryDto {
  @IsString()
  @IsNotEmpty()
  host: string;
}
