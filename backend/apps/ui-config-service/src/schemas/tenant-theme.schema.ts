import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';
import { ThemeConfig, ThemeConfigSchema } from './template.schema';

export type TenantThemeDocument = TenantTheme & Document;

@Schema({ timestamps: true })
export class TenantTheme {
  @Prop({ required: true, unique: true, index: true })
  tenantId: string;

  @Prop({ type: ThemeConfigSchema, required: true })
  theme: ThemeConfig;

  @Prop()
  updatedAt?: Date;
}

export const TenantThemeSchema = SchemaFactory.createForClass(TenantTheme);

// Indexes for better query performance
TenantThemeSchema.index({ tenantId: 1 });

// TODO: Add theme presets/variations
// TODO: Add custom CSS support for advanced customization
// TODO: Add dark mode theme configuration
