import axios from "axios";
import type { RespuestaLogin, Usuario } from "../types";

const BASE_URL = import.meta.env.VITE_API_URL;

export const iniciarSesion = async ({ username, password }: Usuario) => {
  const respuesta = await axios.post<RespuestaLogin>(BASE_URL + "/auth/login", {
    username,
    password,
  });

  return respuesta;
};
