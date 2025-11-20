import { IsString, IsNotEmpty } from 'class-validator';

export class EnrollInCourseDto {
  @IsString()
  @IsNotEmpty()
  tenantId: string;
}
