import { ProductCard } from "../../products/index.js";

export default function CatalogPage({
  products,
  error,
  search,
  status,
  categories,
  categoryId,
  pagination,
  hasActiveFilters,
  onSearchChange,
  onStatusChange,
  onCategoryChange,
  onClearFilters,
  onPageChange,
  onSelectProduct,
  favoriteIds,
  onToggleFavorite,
}) {
  return (
    <section className="showroom-catalog" id="coleccion" aria-labelledby="catalog-title">
      <div className="section-heading">
        <div><span className="eyebrow">La colección</span><h2 id="catalog-title">Para descubrir</h2></div>
        {pagination && <span aria-live="polite">{pagination.total} {pagination.total === 1 ? "prenda" : "prendas"}</span>}
      </div>

      <div className="product-filters">
        <label>
          <span>Buscar prendas</span>
          <input type="search" placeholder="Nombre o descripción" value={search} onChange={(event) => onSearchChange(event.target.value)} />
        </label>
        <label>
          <span>Estado</span>
          <select value={status} onChange={(event) => onStatusChange(event.target.value)}>
            <option value="">Todos los estados</option>
            <option value="available">Disponible</option>
            <option value="reserved">Reservado</option>
            <option value="sold">Vendido</option>
          </select>
        </label>
        <label>
          <span>Categoría</span>
          <select value={categoryId} onChange={(event) => onCategoryChange(event.target.value)}>
            <option value="">Todas las categorías</option>
            {categories.map((category) => <option key={category.id} value={category.id}>{category.name}</option>)}
          </select>
        </label>
        <button type="button" onClick={onClearFilters} disabled={!hasActiveFilters}>Limpiar filtros</button>
      </div>

      {error && (
        <p className="catalog-error" role="alert">
          No se pudo actualizar el catálogo: {error}.
          {products.length > 0 && " Se muestran los últimos resultados cargados."}
        </p>
      )}
      {products.length === 0 ? (
        error ? null : <p className="catalog-empty">No encontramos prendas con esos filtros. Probá otra búsqueda o limpiá los filtros.</p>
      ) : (
        <>
          <div className={`product-list${products.length === 4 ? " product-list--two-columns" : ""}`}>
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onSelect={() => onSelectProduct(product.id)}
                isFavorite={favoriteIds.includes(String(product.id))}
                onToggleFavorite={() => onToggleFavorite(product.id)}
              />
            ))}
          </div>
          {pagination && pagination.totalPages > 1 && (
            <div className="pagination" aria-label="Páginas del catálogo">
              <button type="button" onClick={() => onPageChange((current) => current - 1)} disabled={pagination.page === 1}>Anterior</button>
              <span>Página {pagination.page} de {pagination.totalPages}</span>
              <button type="button" onClick={() => onPageChange((current) => current + 1)} disabled={pagination.page === pagination.totalPages}>Siguiente</button>
            </div>
          )}
        </>
      )}
    </section>
  );
}
