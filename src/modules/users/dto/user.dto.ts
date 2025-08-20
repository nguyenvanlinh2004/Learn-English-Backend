import { IsEmail, IsEnum, IsNotEmpty, IsOptional, MinLength } from '@nestjs/class-validator';

export class CreateUserDto {
  @IsNotEmpty()
  username: string;

  @IsNotEmpty()
  name: string;

  @IsEmail()
  email: string;

  @MinLength(6)
  password: string;

  @IsEnum(['student', 'teacher', 'admin'])
  role: 'student' | 'teacher' | 'admin';

  @IsOptional()
  avatar?: string;
}

export class UpdateUserDto {
  @IsOptional()
  name?: string;

  @IsOptional()
  @IsEmail()
  email?: string;

  @IsOptional()
  avatar?: string;
}
