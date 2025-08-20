import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type TrialBookingDocument = TrialBooking & Document;

@Schema({ timestamps: true })
export class TrialBooking {
  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  studentId: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  teacherId: Types.ObjectId;

  @Prop({ required: true })
  schedule: Date;

  @Prop({
    enum: ['pending', 'approved', 'completed', 'canceled'],
    default: 'pending',
  })
  status: string;
}

export const TrialBookingSchema = SchemaFactory.createForClass(TrialBooking);
