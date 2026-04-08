import { useState } from "react";
import type { Usuario } from "../types";
import { iniciarSesion } from "../services/AuthService";
import { useAuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function LoginForm() {
  const [usuario, setUsuario] = useState<Usuario>({
    username: "",
    password: "",
  });

  const navigate = useNavigate();

  const [error, setError] = useState<string | null>(null);

  const { setJwtToken } = useAuthContext();

  const enviarFormulario = async (e: React.SubmitEvent) => {
    e.preventDefault();

    try {
      const respuesta = await iniciarSesion(usuario);

      setJwtToken(respuesta.data.jwt_token);
      sessionStorage.setItem("jwtToken", respuesta.data.jwt_token);

      setError(null);
      navigate("/products");
    } catch (error) {
      console.log(error);
      setError("Error credenciales incorrectas");
    }
  };

  const actualizarValores = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setUsuario({
      ...usuario,
      [name]: value,
    });
  };

  return (
    <main
      className="container"
      style={{ maxWidth: "300px", paddingTop: "200px" }}
    >
      {error && <p style={{ color: "red" }}>{error}</p>}
      <form onSubmit={enviarFormulario}>
        <label>
          Usuario
          <input
            type="text"
            name="username"
            value={usuario.username}
            onChange={actualizarValores}
            required
          />
        </label>
        <label>
          Contraseña
          <input
            type="password"
            name="password"
            value={usuario.password}
            onChange={actualizarValores}
            required
          />
        </label>
        <button type="submit" className="contrast">
          Iniciar sesión
        </button>
      </form>
    </main>
  );
}
