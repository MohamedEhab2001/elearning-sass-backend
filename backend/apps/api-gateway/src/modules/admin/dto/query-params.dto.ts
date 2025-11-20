import { IsOptional, IsString, IsInt, Min } from 'class-validator';
import { Type } from 'class-transformer';

export class PaginationDto {
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  page?: number = 1;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  limit?: number = 10;
}

export class GetTenantsQueryDto extends PaginationDto {
  @IsOptional()
  @IsString()
  status?: string;
}

export class GetInstructorsQueryDto extends PaginationDto {
  @IsOptional()
  @IsString()
  status?: string;
}

export class GetCoursesQueryDto extends PaginationDto {
  @IsOptional()
  @IsString()
  tenantId?: string;

  @IsOptional()
  @IsString()
  instructorId?: string;

  @IsOptional()
  @IsString()
  status?: string;
}

export class GetPayoutRequestsQueryDto extends PaginationDto {
  @IsOptional()
  @IsString()
  status?: string;
}
