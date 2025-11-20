import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type CommissionTierDocument = CommissionTier & Document;

@Schema({ timestamps: true })
export class CommissionTier {
  @Prop({ type: String, index: true })
  tenantId?: string;

  @Prop({ required: true })
  minMonthlySales: number;

  @Prop({ type: Number })
  maxMonthlySales?: number;

  @Prop({ required: true })
  commissionRate: number;

  @Prop({ type: Boolean, default: false })
  isDefault: boolean;
}

export const CommissionTierSchema =
  SchemaFactory.createForClass(CommissionTier);

// Indexes for efficient tier lookups
CommissionTierSchema.index({ tenantId: 1, minMonthlySales: 1 });
CommissionTierSchema.index({ isDefault: 1 });
