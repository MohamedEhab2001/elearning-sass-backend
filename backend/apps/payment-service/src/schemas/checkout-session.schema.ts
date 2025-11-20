import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type CheckoutSessionDocument = CheckoutSession & Document;

export enum CheckoutSessionStatus {
  PENDING = 'pending',
  PAID = 'paid',
  FAILED = 'failed',
  EXPIRED = 'expired',
}

export enum PaymentProvider {
  PAYMOB = 'paymob',
  STRIPE = 'stripe',
}

@Schema({ timestamps: true })
export class CheckoutSession {
  @Prop({ required: true, index: true })
  tenantId: string;

  @Prop({ required: true, index: true })
  instructorId: string;

  @Prop({ required: true, index: true })
  studentId: string;

  @Prop({ required: true, index: true })
  courseId: string;

  @Prop({ type: String, enum: PaymentProvider, required: true })
  provider: PaymentProvider;

  @Prop({ type: String })
  providerSessionId?: string;

  @Prop({ required: true })
  amount: number;

  @Prop({ required: true, default: 'EGP' })
  currency: string;

  @Prop({
    type: String,
    enum: CheckoutSessionStatus,
    default: CheckoutSessionStatus.PENDING,
    index: true,
  })
  status: CheckoutSessionStatus;

  @Prop({ type: String })
  redirectUrl?: string;

  @Prop({ type: String })
  successReturnUrl?: string;

  @Prop({ type: String })
  cancelReturnUrl?: string;

  @Prop({ type: Object })
  metadata?: Record<string, any>;
}

export const CheckoutSessionSchema =
  SchemaFactory.createForClass(CheckoutSession);

// Compound indexes for efficient queries
CheckoutSessionSchema.index({ tenantId: 1, studentId: 1, createdAt: -1 });
CheckoutSessionSchema.index({ tenantId: 1, instructorId: 1, createdAt: -1 });
CheckoutSessionSchema.index({ providerSessionId: 1 });
CheckoutSessionSchema.index({ status: 1, createdAt: -1 });
