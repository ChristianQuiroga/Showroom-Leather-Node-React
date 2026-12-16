import ImageWithFallback from "../../../components/ImageWithFallback.jsx";
import WhatsAppIcon from "../../../components/WhatsAppIcon.jsx";
import { useProductDetail } from "../hooks/useProductDetail.js";

const formatPrice = (price) =>
  Number(price).toLocaleString("es-AR", {
    style: "currency",
    currency: "ARS",
    minimumFractionDigits: 0,
  });

const formatStatus = (status) => {
  const statuses = {
    available: "Disponible",
    reserved: "Reservado",
    sold: "Vendido",
  };

  return statuses[status] || status;
};

function ProductDetail({ productId, onBack, backLabel = "Volver a la colección", isFavorite, onToggleFavorite }) {
  const {
    product,
    images,
    selectedImageId,
    selectedImage,
    loading,
    error,
    galleryError,
    selectImage,
  } = useProductDetail(productId);

  if (loading) {
    return <p>Cargando producto...</p>;
  }

  if (error) {
    return (
      <section className="product-detail-page">
        <button className="back-link" type="button" onClick={onBack}>← {backLabel}</button>
        <p>{error}</p>
      </section>
    );
  }

  if (!product) {
    return null;
  }

  return (
    <main className="product-detail-page">
      <section className="product-detail">
        <button className="back-link" type="button" onClick={onBack}>← {backLabel}</button>
        <div className="product-detail__layout">
          <div className="product-detail__media">
            {selectedImage ? (
              <ImageWithFallback
                src={selectedImage.image_url}
                alt={selectedImage.alt_text || product.name}
                imageClassName="product-detail__image"
                placeholderClassName="product-detail__placeholder"
              />
            ) : (
              <div className="product-detail__placeholder">Sin imagen</div>
            )}
            {galleryError && (
              <p className="product-detail__gallery-error" role="alert">
                No se pudo cargar la galería: {galleryError}
              </p>
            )}
            {images.length > 1 && (
              <div className="product-detail__thumbnails" aria-label="Galería de imágenes">
                {images.map((image, index) => {
                  const isSelected = image.id === selectedImageId;
                  const imageAlt = image.alt_text || product.name;
                  return (
                    <button
                      className={`product-detail__thumbnail${isSelected ? " product-detail__thumbnail--selected" : ""}`}
                      type="button"
                      key={image.id}
                      onClick={() => selectImage(image.id)}
                      aria-label={`Mostrar imagen ${index + 1}: ${imageAlt}`}
                      aria-pressed={isSelected}
                    >
                      <ImageWithFallback
                        src={image.image_url}
                        alt={imageAlt}
                        imageClassName="product-detail__thumbnail-image"
                        placeholderClassName="product-detail__thumbnail-placeholder"
                      />
                    </button>
                  );
                })}
              </div>
            )}
          </div>
          <div className="product-detail__info">
            <span className="eyebrow">Pieza seleccionada</span>
            <h2>{product.name}</h2>
            <button className={`detail-favorite${isFavorite ? " detail-favorite--active" : ""}`} type="button" onClick={() => onToggleFavorite(product.id)} aria-pressed={isFavorite}>
              <span aria-hidden="true">{isFavorite ? "★" : "☆"}</span> {isFavorite ? "Quitar de favoritos" : "Guardar en favoritos"}
            </button>
            <p><strong>Código:</strong> {product.code}</p>
            <p><strong>Descripción:</strong> {product.description || "Sin descripción"}</p>
            <p><strong>Categoría:</strong> {product.category_name}</p>
            <p><strong>Material:</strong> {product.material || "Sin especificar"}</p>
            <p><strong>Color:</strong> {product.color || "Sin especificar"}</p>
            <p><strong>Talle:</strong> {product.size || "Sin especificar"}</p>
            <p><strong>Precio:</strong> {formatPrice(product.price)}</p>
            <p><strong>Estado:</strong> {formatStatus(product.status)}</p>
            {product.whatsappUrl && (
              <a className="whatsapp-button" href={product.whatsappUrl} target="_blank" rel="noreferrer">
                <WhatsAppIcon /> Consultar por WhatsApp
              </a>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}

export default ProductDetail;
