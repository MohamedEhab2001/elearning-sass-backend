import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type TenantDocument = Tenant & Document;

/**
 * Tenant Schema - Core multi-tenancy model
 * Each tenant represents an instructor's academy/platform instance
 * Supports white-labeling with custom branding and domain configuration
 */
@Schema({ timestamps: true })
export class Tenant {
  @Prop({ required: true })
  name: string;

  @Prop({ required: true, unique: true, lowercase: true, trim: true })
  slug: string; // Used in URLs/subdomains (e.g., "alpha-academy")

  @Prop({ required: true, index: true })
  ownerUserId: string; // References User ID from auth-service

  @Prop({
    type: {
      primaryColor: { type: String, required: false },
      secondaryColor: { type: String, required: false },
      accentColor: { type: String, required: false },
      logoUrl: { type: String, required: false },
    },
    _id: false,
  })
  branding?: {
    primaryColor?: string;
    secondaryColor?: string;
    accentColor?: string;
    logoUrl?: string;
  };

  @Prop({
    type: {
      customDomain: { type: String, required: false },
      subdomain: { type: String, required: false },
    },
    _id: false,
  })
  domainConfig?: {
    customDomain?: string; // e.g., "myacademy.com"
    subdomain?: string; // e.g., "alpha" → "alpha.main-domain.com"
  };

  @Prop({ type: String, default: 'starter' })
  plan: string; // "starter" | "pro" | "enterprise"

  @Prop({ default: true })
  isActive: boolean;

  @Prop()
  createdAt?: Date;

  @Prop()
  updatedAt?: Date;
}

export const TenantSchema = SchemaFactory.createForClass(Tenant);

// Indexes for better query performance
TenantSchema.index({ slug: 1 }, { unique: true });
TenantSchema.index({ ownerUserId: 1 });
TenantSchema.index({ isActive: 1 });
