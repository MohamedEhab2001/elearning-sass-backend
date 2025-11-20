import {
  IsString,
  IsNotEmpty,
  IsOptional,
  IsEnum,
  IsNumber,
  IsBoolean,
  IsMongoId,
  IsArray,
  ValidateNested,
  Min,
} from 'class-validator';
import { Type } from 'class-transformer';

// Course DTOs
export enum CoursePriceType {
  ONE_TIME = 'one_time',
  SUBSCRIPTION = 'subscription',
  FREE = 'free',
}

export enum CourseStatus {
  DRAFT = 'draft',
  PUBLISHED = 'published',
  ARCHIVED = 'archived',
}

export enum CourseLevel {
  BEGINNER = 'beginner',
  INTERMEDIATE = 'intermediate',
  ADVANCED = 'advanced',
}

export class CoursePriceDto {
  @IsEnum(CoursePriceType)
  @IsNotEmpty()
  type: CoursePriceType;

  @IsNumber()
  @Min(0)
  @IsOptional()
  amount?: number;

  @IsString()
  @IsOptional()
  currency?: string;
}

export class CreateCourseDto {
  @IsMongoId()
  @IsNotEmpty()
  tenantId: string;

  @IsString()
  @IsNotEmpty()
  instructorId: string;

  @IsString()
  @IsNotEmpty()
  title: string;

  @IsString()
  @IsNotEmpty()
  slug: string;

  @IsString()
  @IsOptional()
  description?: string;

  @IsEnum(CourseStatus)
  @IsOptional()
  status?: CourseStatus;

  @IsString()
  @IsOptional()
  thumbnailUrl?: string;

  @ValidateNested()
  @Type(() => CoursePriceDto)
  @IsNotEmpty()
  price: CoursePriceDto;

  @IsArray()
  @IsString({ each: true })
  @IsOptional()
  tags?: string[];

  @IsEnum(CourseLevel)
  @IsOptional()
  level?: CourseLevel;

  @IsString()
  @IsOptional()
  language?: string;
}

export class UpdateCourseDto {
  @IsString()
  @IsOptional()
  title?: string;

  @IsString()
  @IsOptional()
  slug?: string;

  @IsString()
  @IsOptional()
  description?: string;

  @IsEnum(CourseStatus)
  @IsOptional()
  status?: CourseStatus;

  @IsString()
  @IsOptional()
  thumbnailUrl?: string;

  @ValidateNested()
  @Type(() => CoursePriceDto)
  @IsOptional()
  price?: CoursePriceDto;

  @IsArray()
  @IsString({ each: true })
  @IsOptional()
  tags?: string[];

  @IsEnum(CourseLevel)
  @IsOptional()
  level?: CourseLevel;

  @IsString()
  @IsOptional()
  language?: string;
}

// Section DTOs
export class CreateSectionDto {
  @IsMongoId()
  @IsNotEmpty()
  courseId: string;

  @IsString()
  @IsNotEmpty()
  title: string;

  @IsNumber()
  @Min(0)
  @IsOptional()
  order?: number;
}

export class UpdateSectionDto {
  @IsString()
  @IsOptional()
  title?: string;

  @IsNumber()
  @Min(0)
  @IsOptional()
  order?: number;
}

// Lesson DTOs
export enum LessonType {
  VIDEO = 'video',
  PDF = 'pdf',
  QUIZ = 'quiz',
  TEXT = 'text',
}

export class LessonContentRefDto {
  // Video fields
  @IsString()
  @IsOptional()
  videoUrl?: string;

  @IsNumber()
  @IsOptional()
  durationSeconds?: number;

  // PDF fields
  @IsString()
  @IsOptional()
  pdfUrl?: string;

  @IsNumber()
  @IsOptional()
  pagesCount?: number;

  // Quiz fields
  @IsString()
  @IsOptional()
  quizId?: string;

  // Text fields
  @IsString()
  @IsOptional()
  richText?: string;

  @IsString()
  @IsOptional()
  html?: string;
}

export class CreateLessonDto {
  @IsMongoId()
  @IsNotEmpty()
  courseId: string;

  @IsMongoId()
  @IsNotEmpty()
  sectionId: string;

  @IsString()
  @IsNotEmpty()
  title: string;

  @IsEnum(LessonType)
  @IsNotEmpty()
  type: LessonType;

  @ValidateNested()
  @Type(() => LessonContentRefDto)
  @IsOptional()
  contentRef?: LessonContentRefDto;

  @IsNumber()
  @Min(0)
  @IsOptional()
  order?: number;

  @IsBoolean()
  @IsOptional()
  isPreview?: boolean;
}

export class UpdateLessonDto {
  @IsString()
  @IsOptional()
  title?: string;

  @IsEnum(LessonType)
  @IsOptional()
  type?: LessonType;

  @ValidateNested()
  @Type(() => LessonContentRefDto)
  @IsOptional()
  contentRef?: LessonContentRefDto;

  @IsNumber()
  @Min(0)
  @IsOptional()
  order?: number;

  @IsBoolean()
  @IsOptional()
  isPreview?: boolean;
}
