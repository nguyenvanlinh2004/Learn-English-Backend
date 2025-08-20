import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type CoursePackageDocument = CoursePackage & Document;

@Schema({ timestamps: true })
export class CoursePackage {
  @Prop({ required: true })
  title: string;

  @Prop()
  description: string;

  @Prop({ required: true })
  numSessions: number;

  @Prop({ required: true })
  price: number;
}

export const CoursePackageSchema = SchemaFactory.createForClass(CoursePackage);
