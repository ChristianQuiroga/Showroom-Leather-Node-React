import WhatsAppIcon from "../../components/WhatsAppIcon.jsx";

export default function PublicLayout({
  favoriteCount,
  onOpenFavorites,
  contactUrl,
  children,
}) {
  return (
    <main className="app" id="inicio">
      <header className="showroom-header">
        <a
          className="brand"
          href="#inicio"
          aria-label="Showroom Leather, volver al inicio"
        >
          <span className="brand__name">Showroom Leather</span>
          <span className="brand__caption">
            Selección de prendas en cuero
          </span>
        </a>
        <nav className="showroom-nav" aria-label="Navegación principal">
          <a href="#coleccion">Colección</a>
          <button
            className="favorites-access"
            type="button"
            onClick={onOpenFavorites}
          >
            ☆ Favoritos ({favoriteCount})
          </button>
          <a href="#contacto">Consultas</a>
        </nav>
      </header>

      <section className="showroom-hero" aria-labelledby="hero-title">
        <div className="showroom-hero__copy">
          <span className="eyebrow">Piezas elegidas, una a una</span>
          <h1 id="hero-title">
            El cuero tiene <em>historia.</em>
          </h1>
          <p>
            Explorá prendas de cuero con detalles únicos. Mirá cada pieza y
            consultanos antes de elegir.
          </p>
          <a className="primary-link" href="#coleccion">
            Ver la colección
          </a>
        </div>
        <img
          src="/assets/hero-artesanal.jpeg"
          alt="Prenda de cuero marrón fotografiada en maniquí"
        />
      </section>

      {children}

      <footer className="showroom-footer" id="contacto">
        <div>
          <strong>Showroom Leather</strong>
          <p>Prendas de cuero para descubrir con tiempo.</p>
        </div>
        <div>
          <strong>Explorar</strong>
          <a href="#coleccion">Ver la colección</a>
          <a href="#inicio">Volver al inicio</a>
        </div>
        <div>
          <strong>Consultas</strong>
          <p>Elegí una prenda o escribinos por WhatsApp.</p>
          {contactUrl && (
            <a
              className="footer-whatsapp"
              href={contactUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="Escribir al showroom por WhatsApp"
            >
              <WhatsAppIcon /> Escribir por WhatsApp
            </a>
          )}
        </div>
      </footer>
    </main>
  );
}
