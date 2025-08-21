// teachers.module.ts
import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { TeachersService } from './teachers.service';
import { TeachersController } from './teachers.controller';
import { TeacherProfile, TeacherProfileSchema } from './schemas/teacher.schema';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: TeacherProfile.name, schema: TeacherProfileSchema },
    ]),
  ],
  providers: [TeachersService],
  controllers: [TeachersController],
  exports: [TeachersService], // nếu cần dùng ở module khác
})
export class TeachersModule {}
