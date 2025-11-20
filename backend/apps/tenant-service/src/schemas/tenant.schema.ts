import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type TenantDomainStatus = 'inactive' | 'pending' | 'verified' | 'blocked';

export type TenantDocument = Tenant & Document;

@Schema({ timestamps: true })
export class Tenant {
  @Prop({ required: true })
  name: string;

  @Prop({ required: true, unique: true })
  slug: string;

  @Prop({ required: true })
  ownerInstructorId: string;

  // Domain configuration fields
  @Prop({ unique: true, sparse: true })
  subdomain?: string;

  @Prop({ unique: true, sparse: true })
  customDomain?: string;

  @Prop({ type: String, enum: ['inactive', 'pending', 'verified', 'blocked'], default: 'inactive' })
  domainStatus: TenantDomainStatus;

  @Prop()
  domainVerificationToken?: string;

  @Prop({ type: Date })
  domainVerifiedAt?: Date;

  // Theme configuration (optional, can be expanded later)
  @Prop({ type: Object })
  theme?: Record<string, any>;

  // Timestamps
  createdAt?: Date;
  updatedAt?: Date;
}

export const TenantSchema = SchemaFactory.createForClass(Tenant);

// Indexes
TenantSchema.index({ slug: 1 });
TenantSchema.index({ subdomain: 1 }, { sparse: true });
TenantSchema.index({ customDomain: 1 }, { sparse: true });
TenantSchema.index({ ownerInstructorId: 1 });
TenantSchema.index({ domainStatus: 1 });
