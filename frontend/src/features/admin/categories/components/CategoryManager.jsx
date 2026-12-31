import { useAdminCategories } from "../hooks/useAdminCategories.js";

function CategoryManager({ token, onBack, onAuthError }) {
  const {
    categories,
    name,
    setName,
    editingId,
    message,
    error,
    loading,
    handleSubmit,
    handleEdit,
    handleDeactivate,
    handleActivate,
    handleCancelEdit,
  } = useAdminCategories({ token, onAuthError });
  return (
    <main className="category-page">
      <section className="category-card">
        <button type="button" onClick={onBack}>
          Volver
        </button>

        <h1>Gestionar categorías</h1>

        <form onSubmit={handleSubmit}>
          <label>
            Nombre
            <input
              type="text"
              value={name}
              onChange={(event) => setName(event.target.value)}
              required
            />
          </label>

          <button type="submit" disabled={loading || !name.trim()}>
            {loading
              ? "Guardando..."
              : editingId
                ? "Guardar cambios"
                : "Crear categoría"}
          </button>

          {editingId && (
            <button type="button" onClick={handleCancelEdit}>
              Cancelar edición
            </button>
          )}
        </form>

        {message && (
          <p className="form-message form-message--success">{message}</p>
        )}

        {error && (
          <div className="form-message form-message--error">
            <strong>No se pudo completar la operación.</strong>
            <p>{error}</p>
          </div>
        )}

        <div className="category-list">
          {categories.map((category) => (
            <article className="category-item" key={category.id}>
              <div>
                <strong>{category.name}</strong>
                <p>Estado: {category.is_active ? "Activa" : "Inactiva"}</p>
              </div>

              <div className="category-actions">
                <button type="button" onClick={() => handleEdit(category)}>
                  Editar
                </button>

                {category.is_active ? (
                  <button
                    type="button"
                    onClick={() => handleDeactivate(category.id)}
                  >
                    Desactivar
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => handleActivate(category.id)}
                  >
                    Activar
                  </button>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}

export default CategoryManager;