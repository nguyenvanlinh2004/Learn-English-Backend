import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type TeacherProfileDocument = TeacherProfile & Document;

@Schema({ timestamps: true })
export class TeacherProfile {
  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  userId: Types.ObjectId;

  @Prop()
  bio: string;

  @Prop({ type: [String] })
  languages: string[];

  @Prop({ required: true })
  pricePerHour: number;

  @Prop({ default: 0 })
  rating: number;

}

export const TeacherProfileSchema = SchemaFactory.createForClass(TeacherProfile);
