import { Controller, Post, Body } from '@nestjs/common';
import { UserRegisterRequestDto } from './dtos/request/user-register-request.dto';
import { AuthService } from './services/auth.service';


@Controller('v1/auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('register')
  async register(@Body() userRegisterDto: UserRegisterRequestDto) {
    return this.authService.register(userRegisterDto);
  }
}
