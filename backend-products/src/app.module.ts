import { Module } from '@nestjs/common';
import { ProductsModule } from './products/products.module';
import { UsuariosModule } from './usuarios/usuarios.module';
import { AuthModule } from './auth/auth.module';

@Module({
  imports: [ProductsModule, UsuariosModule, AuthModule],
  controllers: [],
  providers: [],
})
export class AppModule {}
