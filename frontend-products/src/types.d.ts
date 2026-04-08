interface Producto {
  productoId? : number;
  nombre : string;
  descripcion : string;
  precio: number;
  stock: number;
  minStock: number;
  maxStock: number;
}

interface Usuario {
  username: string;
  password: string;
}

interface RespuestaLogin {
  jwt_token: string;
}

export const Producto, Usuario, RespuestaLogin;