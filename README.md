# CRUD Productos

Este proyecto es un crud de productos desarrollado con las tecnologias de NestJS con Prisma como ORM, React y PostgreSQL, además de implementar autenticación mediante web token y utilizar picocss para los estilos.

## Funcionalidades

- Inicio de sesión
  ### Credenciales válidas
```json
{
  usuario: admin
  contraseña: password
}
```
  <img width="432" height="353" alt="image" src="https://github.com/user-attachments/assets/5aec2019-770d-4481-b560-9d2355028e98" />
  
- Crear, Actualizar, Listar productos
  <img width="1640" height="447" alt="image" src="https://github.com/user-attachments/assets/2603b9ce-af1c-47f5-9f34-db3de9947a31" />
  
- Validaciones de campos (front y back)
  <img width="791" height="640" alt="image" src="https://github.com/user-attachments/assets/a5fe0251-9ac0-479d-9694-d3e2e5babe65" />
  
- Filtrado desde el front end
- Protección de endpoint
- Borrado lógico de la tabla products

## Instalación en local

Hay que renombrar los archivos con las variables de entorno (.env.example -> .env)

Para iniciar el contenedor con la imagen de PostgreSQL en docker

```bash
  docker-compose up -d
```

Para ejecutar el backend de NestJS en modo desarollo e inicializar la base de datos

```bash
  cd ./backend-products
  npm install
  npx prisma generate
  npx prisma migrate dev
  npx prisma db seed
  npm run start:dev
```

Para ejecutar el frontend de React

```bash
  cd ./frontend-products
  npm install
  npm run dev
```

## Esquema de la base de datos generado con Prisma

```sql
CREATE TABLE "products" (
    "productoId" SERIAL NOT NULL,
    "nombre" TEXT NOT NULL,
    "descripcion" TEXT NOT NULL,
    "precio" DECIMAL(65,30) NOT NULL,
    "stock" INTEGER NOT NULL,
    "maxStock" INTEGER NOT NULL,
    "minStock" INTEGER NOT NULL,
    "eliminado" BOOLEAN NOT NULL DEFAULT false,

    CONSTRAINT "products_pkey" PRIMARY KEY ("productoId")
);

CREATE TABLE "Usuario" (
    "username" TEXT NOT NULL,
    "password" TEXT NOT NULL,

    CONSTRAINT "Usuario_pkey" PRIMARY KEY ("username")
);
```

## Endpoints

Todos los endpoints a excepción del de login requieren autenticación mediante token con el encabezado
**Authorization: Bearer**

### `POST /auth/login`

Inicia sesión para obtener acceso a las rutas protegidas.

```json
{
  "username": "admin",
  "password": "password"
}
```

---

### `GET /products`

Obtiene todos los productos guardados y que no han sido eliminados.

### `POST /products`

Crea un nuevo producto.

```json
{
  "nombre": "iPhone 17",
  "descripcion": "Smarthpone gama alta",
  "precio": 24000,
  "stock": 10,
  "maxStock": 30,
  "minStock": 10
}
```

---

### `PUT /products/:id`

Actualiza los atributos de un producto existente.

```json
  {
    "productoId": "1",
    "nombre": "iPhone 17",
    "descripcion": "Smarthpone gama alta",
    "precio": 24000,
    "stock": 10,
    "maxStock": 30,
    "minStock": 10
  }
```

---

### `DELETE /products/:id`

Hace un borrado lógico del producto cambiando el atributo de eliminado a true.
