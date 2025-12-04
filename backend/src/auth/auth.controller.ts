// src/auth/auth.controller.ts
import { Controller, Post, Body } from '@nestjs/common';
import { AuthService } from './auth.service';
import { Public } from './public.decorator';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('register')
  @Public()
  register(@Body() body: any) {
    return this.authService.register(body);
  }

  @Post('login')
  @Public()
  login(@Body() body: any) {
    return this.authService.login(body);
  }
}