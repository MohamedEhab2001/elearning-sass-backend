import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type CourseDocument = Course & Document;

export enum CourseStatus {
  DRAFT = 'draft',
  PUBLISHED = 'published',
  BLOCKED = 'blocked',
  ARCHIVED = 'archived',
}

/**
 * Course Schema - Main course entity in the multi-tenant system
 * Each course belongs to a tenant and is created by an instructor
 */
@Schema({ timestamps: true })
export class Course {
  @Prop({ type: Types.ObjectId, required: true, index: true })
  tenantId: Types.ObjectId; // Multi-tenant isolation

  @Prop({ type: String, required: true, index: true })
  instructorId: string; // References InstructorProfile or userId

  @Prop({ required: true })
  title: string;

  @Prop({ required: true, lowercase: true, trim: true })
  slug: string; // Unique per tenant

  @Prop({ type: String })
  description?: string;

  @Prop({
    type: String,
    enum: Object.values(CourseStatus),
    default: CourseStatus.DRAFT,
    index: true,
  })
  status: CourseStatus;

  @Prop({ type: String })
  thumbnailUrl?: string;

  @Prop({
    type: {
      type: { type: String, enum: ['one_time', 'subscription', 'free'], required: true },
      amount: { type: Number },
      currency: { type: String }, // "EGP", "USD", "SAR", etc.
    },
    required: true,
    _id: false,
  })
  price: {
    type: 'one_time' | 'subscription' | 'free';
    amount?: number;
    currency?: string;
  };

  @Prop({ type: [String], default: [] })
  tags: string[];

  @Prop({ type: String, enum: ['beginner', 'intermediate', 'advanced'] })
  level?: string;

  @Prop({ type: String }) // e.g., "ar", "en"
  language?: string;

  @Prop()
  createdAt?: Date;

  @Prop()
  updatedAt?: Date;
}

export const CourseSchema = SchemaFactory.createForClass(Course);

// Indexes for better query performance
CourseSchema.index({ tenantId: 1, slug: 1 }, { unique: true }); // Unique slug per tenant
CourseSchema.index({ tenantId: 1, status: 1 });
CourseSchema.index({ instructorId: 1 });
CourseSchema.index({ tags: 1 });
CourseSchema.index({ status: 1 });
