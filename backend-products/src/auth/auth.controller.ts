import { Controller, Post, Body } from '@nestjs/common';
import type { Usuario } from '@prisma/client';
import { AuthService } from './auth.service';
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('login')
  iniciarSesion(@Body() data: Usuario) {
    return this.authService.iniciarSesion(data);
  }
}
