import 'dotenv/config';
import { Pool } from 'pg';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '@prisma/client';

const connectionString = `${process.env.DATABASE_URL}`;
const pool = new Pool({ connectionString });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
  const admin = await prisma.usuario.upsert({
    where: { username: 'admin' },
    update: {},
    create: {
      username: 'admin',
      password: '$2b$12$tJVW2ypPDFag4YGeTNoP7Od/SrzqYYWQO2G9ZjVb..fbatSmAWiA6',
    },
  });
  console.log({ admin });

  await prisma.producto.upsert({
    where: { productoId: 1 },
    update: {},
    create: {
      nombre: 'iPhone 17',
      descripcion: 'Smarthpone gama alta',
      precio: 24000,
      stock: 10,
      maxStock: 30,
      minStock: 10,
    },
  });

  await prisma.producto.upsert({
    where: { productoId: 2 },
    update: {},
    create: {
      nombre: 'Logitech G503',
      descripcion: 'Mouse Gamer inalambrico con sensor de alta gama',
      precio: 936,
      stock: 3,
      maxStock: 20,
      minStock: 5,
    },
  });

  await prisma.producto.upsert({
    where: { productoId: 3 },
    update: {},
    create: {
      nombre: 'TV Samsung',
      descripcion: 'Televisor 55 pulgadas 4K SmartTV',
      precio: 7999,
      stock: 5,
      maxStock: 10,
      minStock: 3,
    },
  });
}

main()
  .then(async () => {
    await prisma.$disconnect();
    await pool.end();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    await pool.end();
    process.exit(1);
  });
