import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type PayoutRequestDocument = PayoutRequest & Document;

export enum PayoutRequestStatus {
  REQUESTED = 'requested',
  APPROVED = 'approved',
  REJECTED = 'rejected',
  PAID = 'paid',
}

@Schema({ timestamps: true })
export class PayoutRequest {
  @Prop({ required: true, index: true })
  instructorId: string;

  @Prop({ required: true, index: true })
  tenantId: string;

  @Prop({ required: true })
  amount: number;

  @Prop({ required: true, default: 'EGP' })
  currency: string;

  @Prop({
    type: String,
    enum: PayoutRequestStatus,
    default: PayoutRequestStatus.REQUESTED,
    index: true,
  })
  status: PayoutRequestStatus;

  @Prop({ required: true, default: Date.now })
  requestedAt: Date;

  @Prop({ type: Date })
  processedAt?: Date;

  @Prop({ type: String })
  adminNote?: string;

  @Prop({ type: String })
  payoutMethod?: string;

  @Prop({ type: Object })
  metadata?: Record<string, any>;
}

export const PayoutRequestSchema = SchemaFactory.createForClass(PayoutRequest);

// Compound indexes for efficient queries
PayoutRequestSchema.index({ tenantId: 1, instructorId: 1, createdAt: -1 });
PayoutRequestSchema.index({ status: 1, requestedAt: -1 });
