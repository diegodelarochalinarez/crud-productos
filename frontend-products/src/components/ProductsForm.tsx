import { useState, useEffect } from "react";
import type { Producto } from "../types";

const defaultProduct: Producto = {
  nombre: "",
  descripcion: "",
  precio: 0,
  stock: 0,
  minStock: 0,
  maxStock: 0,
};

interface ProductsFormProps {
  productoEditar?: Producto;
  abierto: boolean;
  enviar: (producto: Producto) => void;
  cerrar: () => void;
}

export default function ProductsForm({
  productoEditar,
  abierto,
  enviar,
  cerrar,
}: ProductsFormProps) {
  const [producto, setProducto] = useState<Producto>(defaultProduct);

  useEffect(() => {
    const inicializarProducto = () => {
      if (productoEditar) {
        setProducto(productoEditar);
      } else {
        setProducto(defaultProduct);
      }
    };
    inicializarProducto();
  }, [productoEditar]);

  const validarCampos = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value, type } = e.target;

    const valorNumerico = type === "number" ? Number(value) : 0;

    if (type === "number" && valorNumerico < 0) return;

    if (type === "number" && name === "precio" && valorNumerico <= 0) return;

    if (
      (type === "text" || type === "textarea") &&
      !value.match("^[a-zA-Z0-9áéíóúÁÉÍÓÚñÑ\\s]*$")
    )
      return;

    const valor = valorNumerico === 0 ? value : valorNumerico;

    setProducto({
      ...producto,
      [name]: valor,
    });
  };

  const enviarFormulario = (e: React.SubmitEvent) => {
    e.preventDefault();
    enviar(producto);
  };

  if (!abierto) return null;

  return (
    <dialog open={abierto}>
      <article>
        <header>
          <a
            href="#close"
            aria-label="Close"
            className="close"
            onClick={cerrar}
          ></a>
          <h3>{productoEditar ? "Actualizar Producto" : "Agregar Producto"}</h3>
        </header>
        <form onSubmit={enviarFormulario}>
          <label>Nombre</label>
          <input
            type="text"
            name="nombre"
            value={producto.nombre}
            onChange={validarCampos}
            required
          />

          <label>Descripción</label>
          <textarea
            name="descripcion"
            value={producto.descripcion}
            onChange={validarCampos}
            required
          />

          <div className="grid">
            <label>
              Precio
              <input
                type="number"
                name="precio"
                value={producto.precio}
                onChange={validarCampos}
                required
              />
            </label>
            <label>
              Stock
              <input
                type="number"
                name="stock"
                value={producto.stock}
                onChange={validarCampos}
                required
              />
            </label>
          </div>

          <div className="grid">
            <label>
              Stock minimo
              <input
                type="number"
                name="minStock"
                value={producto.minStock}
                onChange={validarCampos}
                required
              />
            </label>
            <label>
              Stock maximo
              <input
                type="number"
                name="maxStock"
                value={producto.maxStock}
                onChange={validarCampos}
                required
              />
            </label>
          </div>

          <div className="grid">
            <button
              type="button"
              className="secondary contained"
              onClick={cerrar}
            >
              Cancelar
            </button>
            <button type="submit">
              {productoEditar ? "Actualizar Producto" : "Agregar Producto"}
            </button>
          </div>
        </form>
      </article>
    </dialog>
  );
}
