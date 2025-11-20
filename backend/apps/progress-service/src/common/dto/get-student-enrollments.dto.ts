import { IsString, IsNotEmpty, IsOptional } from 'class-validator';

export class GetStudentEnrollmentsDto {
  @IsString()
  @IsNotEmpty()
  studentId: string;

  @IsOptional()
  @IsString()
  tenantId?: string;
}
