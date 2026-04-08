import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Producto } from '@prisma/client';

@Injectable()
export class ProductsService {
  constructor(private prisma: PrismaService) {}

  async obtenerProductoPorId(id: number): Promise<Producto | null> {
    return this.prisma.producto.findUniqueOrThrow({
      where: { productoId: id },
    });
  }

  async obtenerProductos(): Promise<Producto[]> {
    return this.prisma.producto.findMany({ where: { eliminado: false } });
  }

  async crearProducto(data: Producto): Promise<Producto> {
    return this.prisma.producto.create({ data });
  }

  async actualizarProducto(id: number, data: Producto): Promise<Producto> {
    return this.prisma.producto.update({
      where: { productoId: id },
      data,
    });
  }

  async eliminarProducto(id: number): Promise<boolean> {
    try {
      const productoPorEliminar = await this.obtenerProductoPorId(id);
      if (productoPorEliminar) {
        productoPorEliminar.eliminado = true;
        await this.actualizarProducto(id, productoPorEliminar);
      }

      return true;
    } catch (error) {
      console.log(error);
      return false;
    }
  }
}
