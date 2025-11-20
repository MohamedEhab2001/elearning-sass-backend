import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type SectionDocument = Section & Document;

/**
 * Section Schema - Course structure/organization
 * Sections group lessons together (e.g., "Week 1", "Introduction", etc.)
 */
@Schema({ timestamps: true })
export class Section {
  @Prop({ type: Types.ObjectId, required: true, index: true })
  courseId: Types.ObjectId; // References Course

  @Prop({ required: true })
  title: string;

  @Prop({ type: Number, required: true, default: 0 })
  order: number; // For ordering sections within a course

  @Prop()
  createdAt?: Date;

  @Prop()
  updatedAt?: Date;
}

export const SectionSchema = SchemaFactory.createForClass(Section);

// Indexes for better query performance
SectionSchema.index({ courseId: 1, order: 1 });
