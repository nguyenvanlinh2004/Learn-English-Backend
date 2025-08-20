import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type LessonScheduleDocument = LessonSchedule & Document;

@Schema({ timestamps: true })
export class LessonSchedule {
  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  studentId: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  teacherId: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: 'CoursePackage', required: true })
  packageId: Types.ObjectId;

  @Prop({ required: true })
  lessonDate: Date;

  @Prop({
    enum: ['Sắp tới', 'Đã hoàn thành', 'Đã bỏ lỡ'],
    default: 'Sắp tới',
  })
  status: string;
}

export const LessonScheduleSchema = SchemaFactory.createForClass(LessonSchedule);
