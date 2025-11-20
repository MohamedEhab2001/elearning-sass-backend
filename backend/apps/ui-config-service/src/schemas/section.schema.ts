import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type SectionDocument = Section & Document;

@Schema({ timestamps: true })
export class Section {
  @Prop({ required: true, type: Types.ObjectId, ref: 'Page', index: true })
  pageId: string;

  @Prop({ required: true, index: true })
  tenantId: string;

  @Prop({ required: true })
  type: string; // Block/component type: "hero", "coursesGrid", "textBlock", etc.

  @Prop({ required: true })
  order: number;

  @Prop({ type: Object, default: {} })
  props: Record<string, any>;

  @Prop()
  createdAt?: Date;

  @Prop()
  updatedAt?: Date;
}

export const SectionSchema = SchemaFactory.createForClass(Section);

// Indexes for better query performance
SectionSchema.index({ pageId: 1, order: 1 });
SectionSchema.index({ tenantId: 1 });

// TODO: Component schema validation based on type
// TODO: Add visibility rules per section (logged in, role-based, etc.)
// TODO: Add A/B testing support for sections
