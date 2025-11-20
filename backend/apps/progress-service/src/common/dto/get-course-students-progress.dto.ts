import { IsString, IsNotEmpty } from 'class-validator';

export class GetCourseStudentsProgressDto {
  @IsString()
  @IsNotEmpty()
  tenantId: string;

  @IsString()
  @IsNotEmpty()
  instructorId: string;

  @IsString()
  @IsNotEmpty()
  courseId: string;
}
