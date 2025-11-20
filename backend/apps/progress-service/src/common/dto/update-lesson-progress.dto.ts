import { IsString, IsNotEmpty, IsEnum, IsOptional, IsNumber, Min } from 'class-validator';
import { LessonStatus } from '../types/lesson-status.enum';

export class UpdateLessonProgressDto {
  @IsString()
  @IsNotEmpty()
  tenantId: string;

  @IsString()
  @IsNotEmpty()
  courseId: string;

  @IsString()
  @IsNotEmpty()
  studentId: string;

  @IsString()
  @IsNotEmpty()
  lessonId: string;

  @IsEnum(LessonStatus)
  status: LessonStatus;

  @IsOptional()
  @IsNumber()
  @Min(0)
  secondsWatched?: number;
}
