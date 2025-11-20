import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type InstructorBalanceDocument = InstructorBalance & Document;

@Schema({ timestamps: true })
export class InstructorBalance {
  @Prop({ required: true, unique: true, index: true })
  instructorId: string;

  @Prop({ required: true, index: true })
  tenantId: string;

  @Prop({ required: true, default: 0 })
  availableAmount: number;

  @Prop({ required: true, default: 0 })
  pendingAmount: number;

  @Prop({ required: true, default: 'EGP' })
  currency: string;
}

export const InstructorBalanceSchema =
  SchemaFactory.createForClass(InstructorBalance);

// Compound index for tenant-specific queries
InstructorBalanceSchema.index({ tenantId: 1, instructorId: 1 }, { unique: true });
