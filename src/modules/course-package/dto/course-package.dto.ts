import { IsMongoId, IsNotEmpty, IsOptional, IsString } from '@nestjs/class-validator';

export class CreateCourseDto {
  @IsNotEmpty()
  @IsString()
  title: string;

  @IsOptional()
  description?: string;

  @IsMongoId()
  teacherId: string;
}

export class UpdateCourseDto {
  @IsOptional()
  title?: string;

  @IsOptional()
  description?: string;
}
