import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type PageDocument = Page & Document;

@Schema({ timestamps: true })
export class Page {
  @Prop({ required: true, index: true })
  tenantId: string;

  @Prop({ required: true })
  name: string;

  @Prop({ required: true })
  path: string; // "/about", "/courses", etc.

  @Prop({ required: true, enum: ['static', 'dynamic'], default: 'static' })
  type: string;

  @Prop()
  createdAt?: Date;

  @Prop()
  updatedAt?: Date;
}

export const PageSchema = SchemaFactory.createForClass(Page);

// Indexes for better query performance
PageSchema.index({ tenantId: 1 });
PageSchema.index({ tenantId: 1, path: 1 }, { unique: true });

// TODO: Add draft/published states for pages
// TODO: Add SEO metadata fields (title, description, keywords, og:image)
// TODO: Add page permissions/visibility (public, private, members-only)
