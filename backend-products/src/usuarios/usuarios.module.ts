import { Module } from '@nestjs/common';
import { UsuariosService } from './usuarios.service';
import { PrismaModule } from '../prisma/prisma.module';

@Module({
  providers: [UsuariosService],
  exports: [UsuariosService],
  imports: [PrismaModule],
})
export class UsuariosModule {}
