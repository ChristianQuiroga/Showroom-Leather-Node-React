import { ProductCard } from "../../../products/index.js";
import { useAdminProductList } from "../hooks/useAdminProductList.js";

function ProductManager({
  token,
  categories,
  onEdit,
  onManageImages,
  onAuthError,
  managerState,
  onManagerStateChange,
}) {
  const { search, status, categoryId } = managerState;
  const {
    products,
    pagination,
    loading,
    actionProductId,
    message,
    error,
    handleStateChange,
  } = useAdminProductList({
    token,
    managerState,
    onManagerStateChange,
    onAuthError,
  });

  const hasActiveFilters = Boolean(search || status || categoryId);

  const handleClearFilters = () => {
    onManagerStateChange({
      search: "",
      status: "",
      categoryId: "",
      page: 1,
    });
  };

  return (
    <main className="product-manager-page">
      <section className="product-manager-card">
        <h1>Gestionar productos</h1>

        <div className="product-filters">
          <input
            type="text"
            placeholder="Buscar producto..."
            value={search}
            onChange={(event) => {
              onManagerStateChange((current) => ({
                ...current,
                search: event.target.value,
                page: 1,
              }));
            }}
          />

          <select
            value={status}
            onChange={(event) => {
              onManagerStateChange((current) => ({
                ...current,
                status: event.target.value,
                page: 1,
              }));
            }}
          >
            <option value="">Todos los estados</option>
            <option value="available">Disponible</option>
            <option value="reserved">Reservado</option>
            <option value="sold">Vendido</option>
          </select>

          <select
            value={categoryId}
            onChange={(event) => {
              onManagerStateChange((current) => ({
                ...current,
                categoryId: event.target.value,
                page: 1,
              }));
            }}
          >
            <option value="">Todas las categorías</option>
            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={handleClearFilters}
            disabled={!hasActiveFilters}
          >
            Limpiar filtros
          </button>
        </div>

        {message && (
          <p className="form-message form-message--success">{message}</p>
        )}

        {error && (
          <div className="form-message form-message--error" role="alert">
            <strong>No se pudo completar la operación.</strong>
            <p>{error}</p>
          </div>
        )}

        {loading ? (
          <p>Cargando productos...</p>
        ) : products.length === 0 ? (
          <p>No se encontraron productos.</p>
        ) : (
          <div className="product-list">
            {products.map((product) => {
              const actionLoading = actionProductId === product.id;

              return (
                <ProductCard
                  key={product.id}
                  product={product}
                  showAdminState
                  actionLoading={actionLoading}
                  onEdit={product.is_active ? () => onEdit(product) : null}
                  onManageImages={
                    product.is_active
                      ? () => onManageImages(product.id)
                      : null
                  }
                  onDeactivate={
                    product.is_active
                      ? () => handleStateChange(product, false)
                      : null
                  }
                  onActivate={
                    product.is_active
                      ? null
                      : () => handleStateChange(product, true)
                  }
                />
              );
            })}
          </div>
        )}

        {pagination && pagination.totalPages > 1 && (
          <div className="pagination">
            <button
              type="button"
              onClick={() =>
                onManagerStateChange((current) => ({
                  ...current,
                  page: current.page - 1,
                }))
              }
              disabled={pagination.page === 1}
            >
              Anterior
            </button>

            <span>
              Página {pagination.page} de {pagination.totalPages}
            </span>

            <button
              type="button"
              onClick={() =>
                onManagerStateChange((current) => ({
                  ...current,
                  page: current.page + 1,
                }))
              }
              disabled={pagination.page === pagination.totalPages}
            >
              Siguiente
            </button>
          </div>
        )}
      </section>
    </main>
  );
}

export default ProductManager;
