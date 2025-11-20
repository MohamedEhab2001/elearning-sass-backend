import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type DomainDocument = Domain & Document;

@Schema({ timestamps: true })
export class Domain {
  @Prop({ required: true, unique: true })
  domain: string;

  @Prop({ required: true })
  tenantId: string;

  @Prop({ required: true })
  instructorId: string;

  @Prop({
    required: true,
    enum: ['pending', 'verified', 'failed'],
    default: 'pending'
  })
  status: string;

  @Prop({ required: true })
  verificationToken: string;

  @Prop()
  verifiedAt?: Date;

  @Prop()
  lastCheckedAt?: Date;

  @Prop()
  failureReason?: string;

  @Prop({ default: 0 })
  verificationAttempts: number;
}

export const DomainSchema = SchemaFactory.createForClass(Domain);
