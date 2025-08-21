import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { TeacherProfile, TeacherProfileDocument } from './schemas/teacher.schema';
import { Model } from 'mongoose';

@Injectable()
export class TeachersService {
    constructor(
        @InjectModel(TeacherProfile.name)
        private teacherModel: Model<TeacherProfileDocument>,
    ) { }

    async CreateOrUpdate(userId: string, data: Partial<TeacherProfile>) {
        return this.teacherModel.findOneAndUpdate(
            { userId },
            { $set: data },
            { new: true, upsert: true },
        );
    }

    async FindAll(filter: any = {}) {
        return this.teacherModel.find(filter).populate('userId', 'name email');
    }

     async findOne(id: string) {
    const teacher = await this.teacherModel
      .findById(id)
      .populate('userId', 'email fullName');
    if (!teacher) {
      throw new NotFoundException('Teacher not found');
    }
    return teacher;
  }
}
