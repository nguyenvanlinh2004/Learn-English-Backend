import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type PaymentDocument = Payment & Document;

@Schema({ timestamps: true })
export class Payment {
  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  studentId: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: 'CoursePackage', required: true })
  packageId: Types.ObjectId;

  @Prop({ required: true })
  amount: number;

  @Prop({
    enum: ['pending', 'paid', 'failed'],
    default: 'pending',
  })
  status: string;

  @Prop({
    enum: ['credit_card', 'paypal', 'bank_transfer'],
    required: true,
  })
  paymentMethod: string;
}

export const PaymentSchema = SchemaFactory.createForClass(Payment);
