import { IsArray, IsMongoId, IsNotEmpty, IsOptional, IsString } from '@nestjs/class-validator';

export class CreateTeacherProfileDto {
  @IsMongoId()
  userId: string; // tham chiếu User

  @IsString()
  @IsNotEmpty()
  bio: string;

  @IsArray()
  subjects: string[];

  @IsOptional()
  @IsArray()
  availability?: string[]; // vd: ["Mon 9-11", "Wed 15-17"]
}

export class UpdateTeacherProfileDto {
  @IsOptional()
  bio?: string;

  @IsOptional()
  subjects?: string[];

  @IsOptional()
  availability?: string[];
}
