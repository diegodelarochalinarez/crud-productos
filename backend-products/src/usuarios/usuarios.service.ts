import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Usuario } from '@prisma/client';

@Injectable()
export class UsuariosService {
  constructor(private readonly prisma: PrismaService) {}

  async encontrarUsuarioPorNombre(username: string): Promise<Usuario | null> {
    return this.prisma.usuario.findUnique({
      where: { username },
    });
  }
}
