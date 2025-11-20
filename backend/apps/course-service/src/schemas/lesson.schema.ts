import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type LessonDocument = Lesson & Document;

/**
 * Lesson Schema - Individual lesson/content item
 * Supports multiple content types: video, pdf, quiz, text
 */
@Schema({ timestamps: true })
export class Lesson {
  @Prop({ type: Types.ObjectId, required: true, index: true })
  courseId: Types.ObjectId; // References Course

  @Prop({ type: Types.ObjectId, required: true, index: true })
  sectionId: Types.ObjectId; // References Section

  @Prop({ required: true })
  title: string;

  @Prop({
    type: String,
    enum: ['video', 'pdf', 'quiz', 'text'],
    required: true,
  })
  type: string;

  @Prop({
    type: {
      // For video type
      videoUrl: { type: String },
      durationSeconds: { type: Number },
      // For pdf type
      pdfUrl: { type: String },
      pagesCount: { type: Number },
      // For quiz type
      quizId: { type: String }, // Placeholder for future quiz service
      // For text type
      richText: { type: String },
      html: { type: String },
    },
    _id: false,
  })
  contentRef?: {
    // Video fields
    videoUrl?: string;
    durationSeconds?: number;
    // PDF fields
    pdfUrl?: string;
    pagesCount?: number;
    // Quiz fields
    quizId?: string;
    // Text fields
    richText?: string;
    html?: string;
  };

  @Prop({ type: Number, required: true, default: 0 })
  order: number; // For ordering lessons within a section

  @Prop({ type: Boolean, default: false })
  isPreview: boolean; // Whether students can view before purchasing

  @Prop()
  createdAt?: Date;

  @Prop()
  updatedAt?: Date;
}

export const LessonSchema = SchemaFactory.createForClass(Lesson);

// Indexes for better query performance
LessonSchema.index({ courseId: 1 });
LessonSchema.index({ sectionId: 1, order: 1 });
LessonSchema.index({ courseId: 1, sectionId: 1 });
