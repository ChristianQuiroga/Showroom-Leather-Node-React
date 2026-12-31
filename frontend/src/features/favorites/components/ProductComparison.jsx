const formatPrice = (value) => Number(value).toLocaleString("es-AR", { style: "currency", currency: "ARS", minimumFractionDigits: 0 });
const statusLabel = { available: "Disponible", reserved: "Reservado", sold: "Vendido" };

export default function ProductComparison({ products }) {
  if (products.length < 2) return null;

  return (
    <section className="comparison" aria-label="Comparación de favoritos">
      <h2>Comparar prendas</h2>
      <div className="comparison__scroll"><table><thead><tr><th scope="col">Detalle</th>{products.map((product) => <th scope="col" key={product.id}>{product.name}</th>)}</tr></thead><tbody>
        <tr><th scope="row">Precio</th>{products.map((product) => <td key={product.id}>{formatPrice(product.price)}</td>)}</tr>
        <tr><th scope="row">Categoría</th>{products.map((product) => <td key={product.id}>{product.category_name || "—"}</td>)}</tr>
        <tr><th scope="row">Material</th>{products.map((product) => <td key={product.id}>{product.material || "—"}</td>)}</tr>
        <tr><th scope="row">Color</th>{products.map((product) => <td key={product.id}>{product.color || "—"}</td>)}</tr>
        <tr><th scope="row">Talle</th>{products.map((product) => <td key={product.id}>{product.size || "—"}</td>)}</tr>
        <tr><th scope="row">Estado</th>{products.map((product) => <td key={product.id}>{statusLabel[product.status] || product.status}</td>)}</tr>
      </tbody></table></div>
    </section>
  );
}
