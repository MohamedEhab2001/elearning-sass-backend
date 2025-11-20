import { IsEnum, IsNotEmpty } from 'class-validator';

export enum CourseStatus {
  DRAFT = 'draft',
  PUBLISHED = 'published',
  BLOCKED = 'blocked',
}

export class UpdateCourseStatusDto {
  @IsEnum(CourseStatus)
  @IsNotEmpty()
  status: CourseStatus;
}
