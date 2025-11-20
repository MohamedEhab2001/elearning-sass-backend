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
  @Prop({ required: true })
  tenantId: string;

  @Prop({ required: true })
  instructorId: string;

  @Prop()
  studentId?: string;

  @Prop()
  courseId?: string;

  @Prop({ type: String, enum: TransactionType, required: true })
  type: TransactionType;

  @Prop({ type: String, enum: TransactionStatus, default: TransactionStatus.PENDING })
  status: TransactionStatus;

  @Prop({ required: true, type: Number })
  amount: number;

  @Prop({ default: 'EGP' })
  currency: string;

  @Prop({ type: Number, default: 0 })
  commissionAmount: number;

  @Prop({ type: Number, default: 0 })
  netAmount: number;

  @Prop()
  paymentMethod?: string;

  @Prop()
  paymentGatewayReference?: string;

  @Prop()
  createdAt?: Date;

  @Prop()
  updatedAt?: Date;
}

export const TransactionSchema = SchemaFactory.createForClass(Transaction);

// Indexes for better query performance
TransactionSchema.index({ tenantId: 1 });
TransactionSchema.index({ instructorId: 1 });
TransactionSchema.index({ studentId: 1 });
TransactionSchema.index({ type: 1 });
TransactionSchema.index({ status: 1 });
