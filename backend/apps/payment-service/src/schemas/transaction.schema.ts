import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type TransactionDocument = Transaction & Document;

export enum TransactionType {
  COURSE_PURCHASE = 'course_purchase',
  PAYOUT = 'payout',
  REFUND = 'refund',
}

export enum TransactionStatus {
  PENDING = 'pending',
  COMPLETED = 'completed',
  FAILED = 'failed',
  CANCELLED = 'cancelled',
}

@Schema({ timestamps: true })
export class Transaction {
  @Prop({ required: true, index: true })
  tenantId: string;

  @Prop({ required: true, index: true })
  instructorId: string;

  @Prop({ type: String, index: true })
  studentId?: string;

  @Prop({ type: String, index: true })
  courseId?: string;

  @Prop({ type: String, enum: Object.values(TransactionType), required: true, index: true })
  type: TransactionType;

  @Prop({ type: String, required: true })
  provider: string;

  @Prop({ type: String })
  providerTransactionId?: string;

  @Prop({ required: true, type: Number })
  grossAmount: number;

  @Prop({ required: true, default: 'EGP' })
  currency: string;

  @Prop({ required: true, default: 0, type: Number })
  commissionRate: number;

  @Prop({ required: true, default: 0, type: Number })
  commissionAmount: number;

  @Prop({ required: true, type: Number })
  netAmount: number;

  @Prop({
    type: String,
    enum: Object.values(TransactionStatus),
    default: TransactionStatus.PENDING,
    index: true,
  })
  status: TransactionStatus;

  @Prop({ type: String })
  paymentMethod?: string;

  @Prop({ type: String })
  paymentGatewayReference?: string;

  @Prop({ type: Object })
  metadata?: Record<string, any>;

  @Prop()
  createdAt?: Date;

  @Prop()
  updatedAt?: Date;
}

export const TransactionSchema = SchemaFactory.createForClass(Transaction);

// Compound indexes for efficient queries
TransactionSchema.index({ tenantId: 1, instructorId: 1, createdAt: -1 });
TransactionSchema.index({ tenantId: 1, studentId: 1, createdAt: -1 });
TransactionSchema.index({ type: 1, status: 1, createdAt: -1 });
TransactionSchema.index({ providerTransactionId: 1 });
TransactionSchema.index({ instructorId: 1 });
TransactionSchema.index({ studentId: 1 });
