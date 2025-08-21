import { Body, Controller, Get, Param, Put, Req, UseGuards } from '@nestjs/common';
import { TeachersService } from './teachers.service';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';
import { request } from 'node:http';
import { Roles } from 'src/comon/decorators/roles.decorator';
import { RolesGuard } from 'src/comon/guards/roles.guard';

@Controller('teachers')
export class TeachersController {
    constructor (private readonly teachersService: TeachersService){}

    @Get()
    async findAll(){
        return this.teachersService.FindAll();
    }

    @Get()
    async findOne(@Param('id') id: string){
        return this.teachersService.findOne(id);
    }

    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles('teacher')
    @Put('me')
    async updateMe(@Req() req, @Body() body: any){
        return this.teachersService.CreateOrUpdate(req.user.userId,body)
    } 
}
