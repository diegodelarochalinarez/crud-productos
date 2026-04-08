import { Injectable } from '@nestjs/common';
import { Usuario } from '@prisma/client';
import { UsuariosService } from '../usuarios/usuarios.service';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  constructor(
    private readonly usuariosService: UsuariosService,
    private readonly jwtService: JwtService,
  ) {}

  async iniciarSesion(data: Usuario): Promise<{ jwt_token: string }> {
    const usuario = await this.usuariosService.encontrarUsuarioPorNombre(
      data.username,
    );

    if (!usuario) {
      throw new Error('Usuario no encontrado');
    }

    const credencialesValidas = await bcrypt.compare(
      data.password,
      usuario.password,
    );

    if (!credencialesValidas) {
      throw new Error('Credenciales inválidas');
    }

    return {
      jwt_token: await this.jwtService.signAsync(usuario),
    };
  }
}
