import { IsString, IsNotEmpty } from 'class-validator';

export class GetStudentCourseProgressDto {
  @IsString()
  @IsNotEmpty()
  tenantId: string;

  @IsString()
  @IsNotEmpty()
  studentId: string;

  @IsString()
  @IsNotEmpty()
  courseId: string;
}
