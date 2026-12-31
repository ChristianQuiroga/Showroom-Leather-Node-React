import { useProductForm } from "../hooks/useProductForm.js";

function ProductForm({
  token,
  categories,
  product,
  onSaved,
  onBack,
  onAuthError,
}) {
  const productId = product?.id;
  const {
    form,
    message,
    error,
    fieldErrors,
    loading,
    saved,
    hasChanges,
    isFieldChanged,
    handleInvalid,
    handleChange,
    handleSubmit,
    continueEditing,
  } = useProductForm({ token, categories, product, onSaved, onAuthError });
  return (
    <main className="product-form-page">
      <section className="product-form-card">
        <button type="button" onClick={onBack}>
          Volver
        </button>

        <h1>{productId ? "Editar producto" : "Nuevo producto"}</h1>

        <form onSubmit={handleSubmit} onInvalid={handleInvalid}>
          <p className="required-fields-hint"><span className="required-indicator" aria-hidden="true">*</span> Campos obligatorios</p>
          <label>
            <span>Nombre <span className="required-indicator" aria-hidden="true">*</span></span>
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              className={isFieldChanged("name") ? "field-changed" : ""}
              required
              aria-required="true"
              aria-invalid={Boolean(fieldErrors.name)}
              aria-describedby={fieldErrors.name ? "product-name-error" : undefined}
            />
            {fieldErrors.name && <span className="field-error" id="product-name-error">{fieldErrors.name}</span>}
          </label>

          <label>
            Descripción
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              className={isFieldChanged("description") ? "field-changed" : ""}
            />
          </label>

          <label>
            <span>Categoría <span className="required-indicator" aria-hidden="true">*</span></span>
            <select
              name="categoryId"
              value={form.categoryId}
              onChange={handleChange}
              className={isFieldChanged("categoryId") ? "field-changed" : ""}
              required
              aria-required="true"
              aria-invalid={Boolean(fieldErrors.categoryId)}
              aria-describedby={fieldErrors.categoryId ? "product-category-error" : undefined}
            >
              <option value="">Seleccionar categoría</option>

              {categories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </select>
            {fieldErrors.categoryId && <span className="field-error" id="product-category-error">{fieldErrors.categoryId}</span>}
          </label>

          <label>
            <span>Material <span className="required-indicator" aria-hidden="true">*</span></span>
            <input
              name="material"
              value={form.material}
              onChange={handleChange}
              className={isFieldChanged("material") ? "field-changed" : ""}
              required
              aria-required="true"
              aria-invalid={Boolean(fieldErrors.material)}
              aria-describedby={fieldErrors.material ? "product-material-error" : undefined}
            />
            {fieldErrors.material && <span className="field-error" id="product-material-error">{fieldErrors.material}</span>}
          </label>

          <label>
            <span>Color <span className="required-indicator" aria-hidden="true">*</span></span>
            <input
              name="color"
              value={form.color}
              onChange={handleChange}
              className={isFieldChanged("color") ? "field-changed" : ""}
              required
              aria-required="true"
              aria-invalid={Boolean(fieldErrors.color)}
              aria-describedby={fieldErrors.color ? "product-color-error" : undefined}
            />
            {fieldErrors.color && <span className="field-error" id="product-color-error">{fieldErrors.color}</span>}
          </label>

          <label>
            <span>Talle <span className="required-indicator" aria-hidden="true">*</span></span>
            <input
              name="size"
              value={form.size}
              onChange={handleChange}
              className={isFieldChanged("size") ? "field-changed" : ""}
              required
              aria-required="true"
              aria-invalid={Boolean(fieldErrors.size)}
              aria-describedby={fieldErrors.size ? "product-size-error" : undefined}
            />
            {fieldErrors.size && <span className="field-error" id="product-size-error">{fieldErrors.size}</span>}
          </label>

          <label>
            <span>Precio <span className="required-indicator" aria-hidden="true">*</span></span>
            <input
              name="price"
              type="number"
              min="0.01"
              step="0.01"
              value={form.price}
              onChange={handleChange}
              className={isFieldChanged("price") ? "field-changed" : ""}
              required
              aria-required="true"
              aria-invalid={Boolean(fieldErrors.price)}
              aria-describedby={fieldErrors.price ? "product-price-error" : undefined}
            />
            {fieldErrors.price && <span className="field-error" id="product-price-error">{fieldErrors.price}</span>}
          </label>

          <label>
            <span>Stock <span className="required-indicator" aria-hidden="true">*</span></span>
            <input
              name="stock"
              type="number"
              min="0"
              step="1"
              value={form.stock}
              onChange={handleChange}
              className={isFieldChanged("stock") ? "field-changed" : ""}
              required
              aria-required="true"
              aria-invalid={Boolean(fieldErrors.stock)}
              aria-describedby={fieldErrors.stock ? "product-stock-error" : undefined}
            />
            {fieldErrors.stock && <span className="field-error" id="product-stock-error">{fieldErrors.stock}</span>}
          </label>

          <label>
            Estado
            <select
              name="status"
              value={form.status}
              onChange={handleChange}
              className={isFieldChanged("status") ? "field-changed" : ""}
            >
              <option value="available">Disponible</option>
              <option value="reserved">Reservado</option>
              <option value="sold">Vendido</option>
            </select>
          </label>

          <label>
            <input
              name="isFeatured"
              type="checkbox"
              checked={form.isFeatured}
              onChange={handleChange}
              className={isFieldChanged("isFeatured") ? "field-changed" : ""}
            />
            Destacado
          </label>

          <label>
            <input
              name="isPublished"
              type="checkbox"
              checked={form.isPublished}
              onChange={handleChange}
              className={isFieldChanged("isPublished") ? "field-changed" : ""}
            />
            Publicado
          </label>

          {message && (
            <p className="form-message form-message--success">{message}</p>
          )}

          {error && (
            <div className="form-message form-message--error" role="alert">
              <strong>
                {productId
                  ? "No se pudo actualizar el producto."
                  : "No se pudo crear el producto."}
              </strong>
              <p>{error}</p>
              <p>Revisá los datos ingresados e intentá nuevamente.</p>
            </div>
          )}

          <button
            type="submit"
            disabled={loading || (productId && (!hasChanges || saved))}
          >
            {loading
              ? "Guardando..."
              : productId
                ? saved
                  ? "Cambios guardados"
                  : "Guardar cambios"
                : "Crear producto"}
          </button>

          {productId && saved && (
            <div className="edit-actions">
              <button type="button" onClick={continueEditing}>
                Seguir editando
              </button>
            </div>
          )}
        </form>
      </section>
    </main>
  );
}

export default ProductForm;
