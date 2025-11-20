import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';
import { EnrollmentStatus } from '../common/types/enrollment-status.enum';

export type EnrollmentDocument = Enrollment & Document;

@Schema({ timestamps: true })
export class Enrollment {
  @Prop({ required: true, index: true })
  tenantId: string;

  @Prop({ required: true, index: true })
  courseId: string;

  @Prop({ required: true, index: true })
  studentId: string;

  @Prop({ type: String, enum: EnrollmentStatus, default: EnrollmentStatus.ACTIVE })
  status: EnrollmentStatus;

  @Prop({ required: true, default: () => new Date() })
  enrolledAt: Date;

  @Prop({ type: Date })
  completedAt?: Date;

  @Prop({ type: String })
  lastLessonId?: string;

  @Prop({ required: true, default: 0 })
  progressPercent: number;

  @Prop({ required: true, default: 0 })
  totalLessonsCount: number;

  @Prop({ required: true, default: 0 })
  completedLessonsCount: number;

  @Prop({ type: Object })
  metadata?: Record<string, any>;

  @Prop()
  createdAt?: Date;

  @Prop()
  updatedAt?: Date;
}

export const EnrollmentSchema = SchemaFactory.createForClass(Enrollment);

// Composite indexes for better query performance
EnrollmentSchema.index({ tenantId: 1, courseId: 1 });
EnrollmentSchema.index({ tenantId: 1, studentId: 1 });
EnrollmentSchema.index({ tenantId: 1, courseId: 1, studentId: 1 }, { unique: true });
