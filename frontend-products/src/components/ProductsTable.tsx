import type { Producto } from "../types";

interface ProductsTableProps {
  productos: Producto[];
  editar: (producto: Producto) => void;
  eliminar: (producto: Producto) => void;
}

export default function ProductsTable({
  productos,
  editar,
  eliminar,
}: ProductsTableProps) {
  return (
    <div className="overflow-auto">
      <table className="striped">
        <thead>
          <tr>
            <th>ID</th>
            <th>Nombre</th>
            <th>Descripción</th>
            <th>Precio</th>
            <th>Stock</th>
            <th>Stock minimo</th>
            <th>Stock maximo</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {productos.length > 0 ? (
            productos.map((producto) => (
              <tr key={producto.productoId}>
                <td>{producto.productoId}</td>
                <td>{producto.nombre}</td>
                <td>{producto.descripcion}</td>
                <td>${Number(producto.precio).toLocaleString("es-MX")}</td>
                <td>{producto.stock}</td>
                <td>{producto.minStock}</td>
                <td>{producto.maxStock}</td>
                <td style={{ display: "flex", gap: "10px" }}>
                  <button
                    className="contained"
                    onClick={() => editar(producto)}
                  >
                    Editar
                  </button>
                  <button
                    className="contained"
                    onClick={() => eliminar(producto)}
                    style={{
                      backgroundColor: "#9B2318",
                      borderColor: "#D93526",
                    }}
                  >
                    Eliminar
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={8} style={{ textAlign: "center" }}>
                No hay productos registrados
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
