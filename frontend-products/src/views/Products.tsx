import ProductsForm from "../components/ProductsForm";
import ProductsTable from "../components/ProductsTable";
import type { Producto } from "../types";
import {
  obtenerProductos,
  crearProducto,
  actualizarProducto,
  eliminarProducto as eliminarProductoService,
} from "../services/ProductsService";
import { useEffect, useState, useMemo } from "react";

export default function Products() {
  const [productos, setProductos] = useState<Producto[]>([]);
  const [error, setError] = useState<string>("");
  const [productoSeleccionado, setProductoSeleccionado] = useState<
    Producto | undefined
  >(undefined);
  const [formularioAbierto, setFormularioAbierto] = useState<boolean>(false);
  const [busqueda, setBusqueda] = useState<string>("");

  const cargarProductos = async () => {
    const res = await obtenerProductos();
    setProductos(res.data);
  };

  useEffect(() => {
    cargarProductos();
  }, []);

  const editarProducto = (producto: Producto) => {
    setProductoSeleccionado(producto);
    setFormularioAbierto(true);
  };

  const eliminarProducto = async (producto: Producto) => {
    if (
      !window.confirm(
        "¿Estás seguro de eliminar el producto con el ID: " +
          producto.productoId,
      )
    )
      return;

    try {
      if (producto.productoId) {
        await eliminarProductoService(producto.productoId);
        console.log("Producto eliminado exitosamente");
        setFormularioAbierto(false);
        await cargarProductos();
      }
    } catch (error) {
      console.error(error);
      setError("Ocurrio un error al eliminar el producto");
    }
  };

  const enviarFormulario = async (producto: Producto) => {
    try {
      if (productoSeleccionado && productoSeleccionado.productoId) {
        await actualizarProducto(productoSeleccionado.productoId, producto);
        console.log("Producto actualizado exitosamente");
      } else {
        await crearProducto(producto);
        console.log("Producto creado exitosamente");
      }

      setFormularioAbierto(false);
      setProductoSeleccionado(undefined);
      await cargarProductos();
    } catch (error) {
      console.error(error);
      setError("Ocurrio un error al crear el producto");
    }
  };

  const productosFiltrados = useMemo(() => {
    if (!busqueda) return productos;

    return productos.filter((producto) =>
      producto.nombre.toLowerCase().includes(busqueda.toLowerCase().trim()),
    );
  }, [productos, busqueda]);

  return (
    <main className="container">
      <h3 style={{ marginTop: "50px" }}>CRUD PRODUCTOS - Prueba Atica</h3>

      <div
        style={{
          display: "flex",
          marginTop: "30px",
          marginBottom: "30px",
          gap: "30px",
          alignItems: "stretch",
          maxHeight: "55px",
        }}
      >
        <input
          name="busqueda"
          type="search"
          placeholder="Buscar productos por nombre"
          onChange={(e) => setBusqueda(e.target.value)}
        />
        <button
          className="contained"
          style={{ backgroundColor: "#47A417", borderColor: "#47A417" }}
          onClick={() => setFormularioAbierto(true)}
        >
          Agregar
        </button>
      </div>

      {error !== "" && <p style={{color: "#D93526"}}>{error}</p>}

      <ProductsTable
        productos={productosFiltrados}
        editar={editarProducto}
        eliminar={eliminarProducto}
      />

      <ProductsForm
        productoEditar={productoSeleccionado}
        enviar={enviarFormulario}
        abierto={formularioAbierto}
        cerrar={() => {
          setFormularioAbierto(false);
          setProductoSeleccionado(undefined);
        }}
      />
    </main>
  );
}
