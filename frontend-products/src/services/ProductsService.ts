import axios from "axios";
import type { Producto } from "../types";

const BASE_URL = import.meta.env.VITE_API_URL + "/products";

const api = axios.create({
  baseURL: BASE_URL,
});

api.interceptors.request.use(
  (config) => {
    const jwtToken = sessionStorage.getItem("jwtToken");
    
    if (jwtToken) {
      config.headers.Authorization = `Bearer ${jwtToken}`;
    }
    
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export const obtenerProductos = async () => {
  const respuesta = await api.get<Producto[]>(BASE_URL);
  return respuesta;
};

export const crearProducto = async (producto: Producto) => {
  const respuesta = await api.post<Producto>(BASE_URL, producto);
  return respuesta;
};

export const actualizarProducto = async (id: number, producto: Producto) => {
  const respuesta = await api.put<Producto>(BASE_URL + "/" + id, producto);
  return respuesta;
};

export const eliminarProducto = async (id: number) => {
  const respuesta = await api.delete(BASE_URL + "/" + id);
  return respuesta;
};
