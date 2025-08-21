import { Body, Controller, Post } from '@nestjs/common';
import { AuthService } from './auth.service';
import { CreateUserDto } from 'src/modules/users/dto/user.dto';

@Controller('auth')
export class AuthController {
    constructor (private readonly authService:AuthService){}

    @Post('register')
    async register(@Body() CreateUserDto: CreateUserDto){
        return this.authService.register(CreateUserDto);
    }

    @Post('login')
    async login(
        @Body() body: {email:string, password: string},
    ){
        const user =await this.authService.validateUser(
            body.email,
            body.password,
        )
        return this.authService.login(user);
    }
}
