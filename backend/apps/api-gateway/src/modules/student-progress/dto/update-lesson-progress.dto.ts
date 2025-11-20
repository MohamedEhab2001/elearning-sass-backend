import { IsString, IsNotEmpty, IsEnum, IsOptional, IsNumber, Min } from 'class-validator';

enum LessonStatus {
  IN_PROGRESS = 'in_progress',
  COMPLETED = 'completed',
}

export class UpdateLessonProgressDto {
  @IsString()
  @IsNotEmpty()
  tenantId: string;

  @IsEnum(LessonStatus)
  status: LessonStatus;

  @IsOptional()
  @IsNumber()
  @Min(0)
  secondsWatched?: number;
}
