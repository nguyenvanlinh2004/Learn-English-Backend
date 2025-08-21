import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { User } from './schemas/user.schema';
import { UsersService } from './users.service';

@Controller('users')
export class UsersController {
      constructor(private readonly usersService: UsersService) {}

  @Get()
  async findAll(): Promise<User[]> {
    return this.usersService.findAll();
  }

  @Get(':id')
  async findOne(@Param('id') id: string): Promise<User> {
    return this.usersService.findOne(id);
  }

  @Post()
  async create(@Body() body: { name: string; email: string; password: string ,role: "student" | "teacher" | "admin"}): Promise<User> {
    return this.usersService.create(body);
  }
}