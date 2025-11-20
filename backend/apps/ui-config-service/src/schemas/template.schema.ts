import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type TemplateDocument = Template & Document;

// Sub-schema for Theme Configuration
@Schema({ _id: false })
export class ThemeConfig {
  @Prop({ required: true })
  primaryColor: string;

  @Prop({ required: true })
  secondaryColor: string;

  @Prop({ required: true })
  accentColor: string;

  @Prop()
  fontFamily?: string;

  @Prop()
  logoUrl?: string;
}

export const ThemeConfigSchema = SchemaFactory.createForClass(ThemeConfig);

// Sub-schema for Template Section
@Schema({ _id: false })
export class TemplateSection {
  @Prop({ required: true })
  type: string; // "hero" | "coursesGrid" | "textBlock" | etc.

  @Prop({ required: true })
  order: number;

  @Prop({ type: Object, default: {} })
  defaultProps: Record<string, any>;
}

export const TemplateSectionSchema = SchemaFactory.createForClass(TemplateSection);

// Sub-schema for Template Page
@Schema({ _id: false })
export class TemplatePage {
  @Prop({ required: true })
  name: string; // "Home", "About", etc.

  @Prop({ required: true })
  path: string; // "/", "/about", etc.

  @Prop({ type: [TemplateSectionSchema], default: [] })
  sections: TemplateSection[];
}

export const TemplatePageSchema = SchemaFactory.createForClass(TemplatePage);

// Main Template Schema
@Schema({ timestamps: true })
export class Template {
  @Prop({ required: true })
  name: string;

  @Prop({ required: true, unique: true })
  slug: string;

  @Prop()
  previewImageUrl?: string;

  @Prop({ type: [TemplatePageSchema], default: [] })
  defaultPages: TemplatePage[];

  @Prop({ type: ThemeConfigSchema, required: true })
  defaultTheme: ThemeConfig;

  @Prop()
  createdAt?: Date;

  @Prop()
  updatedAt?: Date;
}

export const TemplateSchema = SchemaFactory.createForClass(Template);

// Indexes for better query performance
TemplateSchema.index({ slug: 1 });
TemplateSchema.index({ name: 1 });

// TODO: Template versioning for future updates
// TODO: Add template categories/tags for filtering
