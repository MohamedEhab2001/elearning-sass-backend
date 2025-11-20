import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type CourseDocument = Course & Document;

export enum CourseStatus {
  DRAFT = 'draft',
  PUBLISHED = 'published',
  BLOCKED = 'blocked',
}

@Schema({ timestamps: true })
export class Course {
  @Prop({ required: true })
  tenantId: string;

  @Prop({ required: true })
  instructorId: string;

  @Prop({ required: true })
  title: string;

  @Prop({ required: true, unique: true })
  slug: string;

  @Prop()
  description?: string;

  @Prop({ type: String, enum: CourseStatus, default: CourseStatus.DRAFT })
  status: CourseStatus;

  @Prop({ type: Number, default: 0 })
  price: number;

  @Prop()
  currency?: string;

  @Prop()
  thumbnailUrl?: string;

  @Prop()
  createdAt?: Date;

  @Prop()
  updatedAt?: Date;
}

export const CourseSchema = SchemaFactory.createForClass(Course);

// Indexes for better query performance
CourseSchema.index({ tenantId: 1 });
CourseSchema.index({ instructorId: 1 });
CourseSchema.index({ status: 1 });
CourseSchema.index({ slug: 1 });
