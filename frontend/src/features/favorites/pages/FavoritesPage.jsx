import { ProductCard } from "../../products/index.js";
import ProductComparison from "../components/ProductComparison.jsx";
import { useFavoriteProducts } from "../hooks/useFavoriteProducts.js";
import { useProductComparison } from "../hooks/useProductComparison.js";

export default function FavoritesPage({ favoriteIds, onBack, onSelect, onToggleFavorite }) {
  const { products, loading, error } = useFavoriteProducts(favoriteIds);
  const visibleProducts = products.filter((product) => favoriteIds.includes(String(product.id)));
  const { selectedIds, comparedProducts, toggleComparison } = useProductComparison(visibleProducts);

  return (
    <main className="app favorites-page">
      <button className="back-link" type="button" onClick={onBack}>← Volver a la colección</button>
      <div className="section-heading"><div><span className="eyebrow">Tu selección</span><h1>Mis favoritos</h1></div><span>{favoriteIds.length} prendas guardadas</span></div>
      <p>Marcá dos o tres prendas para comparar sus detalles. Tus favoritos quedan guardados en este navegador.</p>
      {error && <p className="catalog-error" role="status">{error}</p>}
      {!favoriteIds.length ? <p className="catalog-empty">Todavía no guardaste ninguna prenda. Explorá la colección y tocá la estrella para agregarla.</p> : loading ? <p>Cargando favoritos...</p> : (
        <div className="product-list">
          {visibleProducts.map((product) => (
            <div className="favorite-item" key={product.id}>
              <ProductCard product={product} onSelect={() => onSelect(product.id)} isFavorite onToggleFavorite={() => onToggleFavorite(product.id)} />
              <label className="compare-choice"><input type="checkbox" checked={selectedIds.includes(product.id)} disabled={!selectedIds.includes(product.id) && selectedIds.length >= 3} onChange={() => toggleComparison(product.id)} /> Comparar</label>
            </div>
          ))}
        </div>
      )}
      <ProductComparison products={comparedProducts} />
    </main>
  );
}
