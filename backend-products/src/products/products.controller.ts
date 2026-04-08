import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  BadRequestException,
  InternalServerErrorException,
} from '@nestjs/common';
import { ProductsService } from './products.service';
import type { Producto } from '@prisma/client';
import { AuthGuard } from '../auth/auth.guard';
import { UseGuards } from '@nestjs/common';

@Controller('products')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  @UseGuards(AuthGuard)
  @Get()
  async obtenerProductos(): Promise<Producto[]> {
    return this.productsService.obtenerProductos();
  }

  @UseGuards(AuthGuard)
  @Post()
  async crearProducto(@Body() data: Producto) {
    this.validarProducto(data);
    return this.productsService.crearProducto(data);
  }

  @UseGuards(AuthGuard)
  @Put(':id')
  async actualizarProducto(@Param('id') id: string, @Body() data: Producto) {
    if (data.productoId && data.productoId !== Number(id)) {
      throw new BadRequestException('El ID del producto no coincide');
    }
    this.validarProducto(data);
    return this.productsService.actualizarProducto(Number(id), data);
  }

  @UseGuards(AuthGuard)
  @Delete(':id')
  async eliminarProducto(@Param('id') id: string) {
    const resultado = await this.productsService.eliminarProducto(Number(id));

    if (!resultado) {
      throw new InternalServerErrorException(
        'Ocurrió un error al eliminar el producto',
      );
    }

    return 'Producto eliminado exitosamente';
  }

  validarProducto(data: Producto): boolean {
    if (!data.nombre || !data.nombre.match('^[a-zA-Z0-9áéíóúÁÉÍÓÚñÑ\\s]+$')) {
      throw new BadRequestException(
        'El nombre no puede contener caracteres especiales',
      );
    }

    if (!data.precio || Number(data.precio) <= 0) {
      throw new BadRequestException('El precio debe ser mayor a 0');
    }

    if (!data.stock || data.stock < 0) {
      throw new BadRequestException('El stock no puede ser menor a 0');
    }

    if (!data.maxStock || data.maxStock < 0) {
      throw new BadRequestException('El stock maximo no puede ser menor a 0');
    }

    if (!data.minStock || data.minStock < 0) {
      throw new BadRequestException('El stock minimo no puede ser menor a 0');
    }

    return true;
  }
}
