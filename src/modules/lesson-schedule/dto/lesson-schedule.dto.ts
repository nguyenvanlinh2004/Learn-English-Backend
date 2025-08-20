import { IsDateString, IsEnum, IsMongoId, IsNotEmpty } from '@nestjs/class-validator';

export class CreateLessonScheduleDto {
  @IsMongoId()
  @IsNotEmpty()
  studentId: string;

  @IsMongoId()
  @IsNotEmpty()
  teacherId: string;

  @IsMongoId()
  @IsNotEmpty()
  packageId: string;

  @IsDateString()
  @IsNotEmpty()
  lessonDate: string; // ISO 8601 format (YYYY-MM-DDTHH:mm:ssZ)

  @IsEnum(['Sắp tới', 'Đã hoàn thành', 'Đã bỏ lỡ'])
  status: 'Sắp tới' | 'Đã hoàn thành' | 'Đã bỏ lỡ';
}

export class UpdateLessonScheduleDto {
  @IsDateString()
  lessonDate?: string;

  @IsEnum(['Sắp tới', 'Đã hoàn thành', 'Đã bỏ lỡ'])
  status?: 'Sắp tới' | 'Đã hoàn thành' | 'Đã bỏ lỡ';
}
