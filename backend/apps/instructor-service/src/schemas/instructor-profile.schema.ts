import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type InstructorProfileDocument = InstructorProfile & Document;

/**
 * InstructorProfile Schema - Instructor details within a tenant
 * Links a user from auth-service to a specific tenant
 * A user can potentially have multiple instructor profiles across different tenants
 */
@Schema({ timestamps: true })
export class InstructorProfile {
  @Prop({ required: true, index: true })
  userId: string; // References User ID from auth-service

  @Prop({ type: Types.ObjectId, required: true, index: true })
  tenantId: Types.ObjectId; // References Tenant

  @Prop({ required: true })
  displayName: string;

  @Prop({ type: String })
  bio?: string;

  @Prop({ type: String })
  avatarUrl?: string;

  @Prop({
    type: {
      facebook: { type: String, required: false },
      instagram: { type: String, required: false },
      youtube: { type: String, required: false },
      website: { type: String, required: false },
    },
    _id: false,
  })
  socialLinks?: {
    facebook?: string;
    instagram?: string;
    youtube?: string;
    website?: string;
  };

  @Prop()
  createdAt?: Date;

  @Prop()
  updatedAt?: Date;
}

export const InstructorProfileSchema = SchemaFactory.createForClass(InstructorProfile);

// Indexes for better query performance
InstructorProfileSchema.index({ userId: 1 });
InstructorProfileSchema.index({ tenantId: 1 });
// Composite index for finding instructor by user within a tenant
InstructorProfileSchema.index({ userId: 1, tenantId: 1 }, { unique: true });
