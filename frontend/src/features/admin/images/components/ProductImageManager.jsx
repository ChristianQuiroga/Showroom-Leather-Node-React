import { useAdminProductImages } from "../hooks/useAdminProductImages.js";

function ProductImageManager({
  productId,
  token,
  onSaved,
  onBack,
  onAuthError,
}) {
  const {
    images,
    file,
    setFile,
    altText,
    setAltText,
    message,
    error,
    pendingAction,
    handleUpload,
    handleSetMain,
    handleDelete,
  } = useAdminProductImages({ productId, token, onSaved, onAuthError });
  return (
    <main className="image-manager-page">
      <section className="image-manager-card">
        <button type="button" onClick={onBack}>
          Volver
        </button>

        <h1>Gestionar imágenes</h1>

        <form onSubmit={handleUpload}>
          <label>
            Imagen
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={(event) => {
                setFile(event.target.files?.[0] || null);
              }}
            />
          </label>

          <label>
            Texto alternativo
            <input
              type="text"
              value={altText}
              onChange={(event) => setAltText(event.target.value)}
            />
          </label>

          <button type="submit" disabled={pendingAction !== null || !file}>
            {pendingAction === "upload" ? "Subiendo..." : "Subir imagen"}
          </button>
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

        <div className="image-manager-list">
          {images.length === 0 ? (
            <p>Este producto no tiene imágenes.</p>
          ) : (
            images.map((image) => (
              <article className="image-manager-item" key={image.id}>
                <img
                  src={image.image_url}
                  alt={image.alt_text || "Imagen del producto"}
                />

                <div>
                  <p>
                    {image.is_main ? "Imagen principal" : "Imagen secundaria"}
                  </p>

                  {!image.is_main && (
                    <button
                      type="button"
                      onClick={() => handleSetMain(image.id)}
                      disabled={pendingAction !== null}
                    >
                      {pendingAction === "set-main"
                        ? "Actualizando..."
                        : "Marcar como principal"}
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => handleDelete(image.id)}
                    disabled={pendingAction !== null}
                  >
                    {pendingAction === "delete" ? "Eliminando..." : "Eliminar"}
                  </button>
                </div>
              </article>
            ))
          )}
        </div>
      </section>
    </main>
  );
}

export default ProductImageManager;