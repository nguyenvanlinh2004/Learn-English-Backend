import { IsDateString, IsEnum, IsMongoId } from '@nestjs/class-validator';

export class CreateBookingDto {
  @IsMongoId()
  studentId: string;

  @IsMongoId()
  teacherId: string;

  @IsDateString()
  schedule: string; // ISO Date string

  @IsEnum(['pending', 'confirmed', 'cancelled'])
  status: 'pending' | 'confirmed' | 'cancelled';
}

export class UpdateBookingDto {
  @IsEnum(['pending', 'confirmed', 'cancelled'])
  status: 'pending' | 'confirmed' | 'cancelled';
}
