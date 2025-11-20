import { IsOptional, IsString, IsInt, Min, Max, IsIn } from 'class-validator';
import { Type } from 'class-transformer';

export class ListDomainsQueryDto {
  @IsOptional()
  @IsIn(['inactive', 'pending', 'verified', 'blocked'])
  status?: 'inactive' | 'pending' | 'verified' | 'blocked';

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  page?: number = 1;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(100)
  limit?: number = 10;
}
