const ADMIN_SECTIONS = [
  { id: "new", label: "Nuevo producto" },
  { id: "products", label: "Gestionar productos" },
  { id: "categories", label: "Gestionar categorías" },
];

export default function AdminLayout({
  section,
  onNavigate,
  onLogout,
  children,
}) {
  return (
    <>
      <header className="app showroom-header showroom-header--admin">
        <span className="brand">
          <span className="brand__name">Showroom Leather</span>
          <span className="brand__caption">Panel de administración</span>
        </span>
        <nav className="showroom-nav" aria-label="Administración">
          {ADMIN_SECTIONS.map(({ id, label }) => (
            <button
              key={id}
              className={section === id ? "admin-nav-active" : ""}
              aria-current={section === id ? "page" : undefined}
              type="button"
              onClick={() => onNavigate(id)}
            >
              {label}
            </button>
          ))}
          <button type="button" onClick={onLogout}>
            Cerrar sesión
          </button>
        </nav>
      </header>
      {children}
    </>
  );
}
