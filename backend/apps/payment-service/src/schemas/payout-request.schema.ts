import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type PayoutRequestDocument = PayoutRequest & Document;

export enum PayoutStatus {
  REQUESTED = 'requested',
  APPROVED = 'approved',
  REJECTED = 'rejected',
  PAID = 'paid',
}

@Schema({ timestamps: true })
export class PayoutRequest {
  @Prop({ required: true })
  instructorId: string;

  @Prop({ required: true })
  tenantId: string;

  @Prop({ required: true, type: Number })
  amount: number;

  @Prop({ default: 'EGP' })
  currency: string;

  @Prop({ type: String, enum: PayoutStatus, default: PayoutStatus.REQUESTED })
  status: PayoutStatus;

  @Prop()
  requestedAt: Date;

  @Prop()
  processedAt?: Date;

  @Prop()
  payoutMethod?: string;

  @Prop()
  adminNote?: string;

  @Prop()
  transactionId?: string;

  @Prop()
  createdAt?: Date;

  @Prop()
  updatedAt?: Date;
}

export const PayoutRequestSchema = SchemaFactory.createForClass(PayoutRequest);

// Indexes for better query performance
PayoutRequestSchema.index({ instructorId: 1 });
PayoutRequestSchema.index({ tenantId: 1 });
PayoutRequestSchema.index({ status: 1 });
