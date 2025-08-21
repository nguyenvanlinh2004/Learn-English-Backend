  import { Module } from '@nestjs/common';
  import { MongooseModule } from '@nestjs/mongoose';
  import { UsersModule } from './modules/users/users.module';
  import { TeachersModule } from './modules/teachers/teachers.module';
  import { CoursePackageService } from './modules/course-package/course-package.service';
  import { CoursePackageController } from './modules/course-package/course-package.controller';
  import { CoursePackageModule } from './modules/course-package/course-package.module';
  import { TrialBookingModule } from './modules/trial-booking/trial-booking.module';
  import { LessonScheduleService } from './modules/lesson-schedule/lesson-schedule.service';
  import { LessonScheduleController } from './modules/lesson-schedule/lesson-schedule.controller';
  import { LessonScheduleModule } from './modules/lesson-schedule/lesson-schedule.module';
  import { PaymentModule } from './modules/payment/payment.module';
  import { AuthModule } from './auth/auth.module';
  import { ConfigModule } from '@nestjs/config';

  @Module({
    imports: [
      MongooseModule.forRoot('mongodb://localhost:27017/learn-english'),
      UsersModule,
      TeachersModule,
      CoursePackageModule,
      TrialBookingModule,
      LessonScheduleModule,
      PaymentModule,
      AuthModule,
      ConfigModule.forRoot({
        isGlobal: true}),
    ],
    providers: [CoursePackageService, LessonScheduleService],
    controllers: [CoursePackageController, LessonScheduleController],
  })
  export class AppModule {}