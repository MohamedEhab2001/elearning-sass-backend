import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';
import { LessonStatus } from '../common/types/lesson-status.enum';

export type LessonProgressDocument = LessonProgress & Document;

@Schema({ timestamps: true })
export class LessonProgress {
  @Prop({ required: true, index: true })
  tenantId: string;

  @Prop({ required: true, type: Types.ObjectId, ref: 'Enrollment', index: true })
  enrollmentId: string;

  @Prop({ required: true, index: true })
  courseId: string;

  @Prop({ required: true, index: true })
  lessonId: string;

  @Prop({ required: true, index: true })
  studentId: string;

  @Prop({ type: String, enum: LessonStatus, default: LessonStatus.NOT_STARTED })
  status: LessonStatus;

  @Prop({ type: Number, default: 0 })
  secondsWatched?: number;

  @Prop({ type: Date })
  lastVisitedAt?: Date;

  @Prop({ type: Date })
  completedAt?: Date;

  @Prop()
  createdAt?: Date;

  @Prop()
  updatedAt?: Date;
}

export const LessonProgressSchema = SchemaFactory.createForClass(LessonProgress);

// Composite indexes for better query performance
LessonProgressSchema.index({ enrollmentId: 1 });
LessonProgressSchema.index({ tenantId: 1, courseId: 1, studentId: 1 });
LessonProgressSchema.index({ tenantId: 1, enrollmentId: 1, lessonId: 1 }, { unique: true });
