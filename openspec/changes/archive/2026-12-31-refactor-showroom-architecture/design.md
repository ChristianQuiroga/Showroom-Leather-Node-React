## Context

Ver `proposal.md` para el motivo y la especificación delta para los criterios de aceptación. En la rama `refactor/showroom-architecture`, basada en `origin/main` (`494c770`), `frontend/src/App.jsx` tiene 588 líneas y concentra 19 estados, carga de productos y categorías, filtros/paginación, favoritos, sesión, navegación Hash y selección de vistas. `ProductForm.jsx` tiene 404 líneas, `ProductImageManager.jsx` 287 y `App.css` 191 líneas con estilos compartidos por varias pantallas.

El frontend ya dispone de servicios HTTP por entidad y un `apiClient.js` común, pero componentes, páginas y servicios se organizan en carpetas globales por tipo. `FavoritesView` combina carga de favoritos y selección de comparación. El paquete frontend no tiene script ni dependencias de tests de componentes.

El backend ya separa `routes`, `controllers`, `services` y `repositories`. Los repositorios encapsulan SQL y el pool. Los servicios importan módulos de repositorio e integraciones/configuración concretas; en particular `productImage.service.js` usa repositorios y funciones de Cloudinary, `auth.service.js` importa repositorio y configuración, y `utils/whatsapp.js` lee configuración de entorno. `app.js` también contiene los handlers HTTP simples de health y contacto. Son puntos de revisión de acoplamiento, no una justificación para reescribir las capas. La entrada actual de la especificación funcional es `openspec/specs/showroom-presentation/spec.md`, complementada por las otras specs vigentes.

## Goals / Non-Goals

**Goals:**

- Hacer de `App.jsx` un punto de composición pequeño y legible, moviendo estado, efectos y flujos al módulo que los posee.
- Definir límites Feature-Based, responsabilidades, exports públicos y una dirección de dependencias comprobable.
- Reducir riesgos de regresión mediante pasos que puedan integrarse y revertirse de forma independiente.
- Revisar la inversión de dependencias del backend con cambios limitados a acoplamientos concretos y justificados.

**Non-Goals:**

- Cambiar navegación percibida, pantallas, contenido, comportamiento artesanal, servicios HTTP, esquema de datos, autorización o integración externa.
- Añadir React Router, Redux, un contenedor IoC, nuevas dependencias o un marco de pruebas frontend en esta fase.
- Migrar todo el CSS de una vez o reorganizar archivos del backend por uniformidad visual.

## Decisions

### Estructura objetivo del frontend

```text
frontend/src/
  app/
    App.jsx                         # composición de layouts y funcionalidades
    navigation/
      useHashNavigation.js          # lectura/escritura aislada del URL Hash
    layouts/
      PublicLayout.jsx
      AdminLayout.jsx
  features/
    catalog/
      pages/CatalogPage.jsx
      components/ProductFilters.jsx
      hooks/useCatalog.js
      index.js                       # API pública de catálogo
    products/
      components/ProductCard.jsx
      components/ProductDetail.jsx
      components/ProductForm.jsx
      hooks/useProductDetail.js
      services/{productService.js,productImageService.js}
      validation/productForm.js
      index.js                       # API pública de productos
    favorites/
      pages/FavoritesPage.jsx
      components/ProductComparison.jsx
      hooks/useFavorites.js
      hooks/useFavoriteProducts.js
      hooks/useProductComparison.js
      index.js                       # API pública de favoritos
    admin/
      auth/{components/Login.jsx,hooks/useAdminSession.js,services/authService.js}
      products/{components/ProductManager.jsx}
      categories/{components/CategoryManager.jsx}
      images/{components/ProductImageManager.jsx}
    contact/
      services/contactService.js
  shared/
    api/apiClient.js
    services/categoryService.js
    components/{ImageWithFallback.jsx,WhatsAppIcon.jsx}
    lib/                            # formatters y helpers realmente compartidos
    styles/{tokens.css,global.css}
```

Los archivos se moverán en etapas y la estructura final puede omitir un directorio si solo contiene un archivo sin cohesión suficiente. No se crearán capas vacías. `main.jsx` seguirá como entrada. `App.jsx` solo conectará layouts, navegación y APIs públicas de funcionalidades; las páginas orquestarán sus hooks y componentes. Las funciones del dominio se exportarán desde entradas explícitas de la funcionalidad cuando otra funcionalidad necesite usarlas; no se accederá a sus archivos internos.

### Estado y límites por funcionalidad

- `useCatalog` poseerá carga, filtros, página, paginación y categorías necesarias para el catálogo. Mantendrá la corrección de página fuera de rango y la política actual de errores.
- `useAdminSession` poseerá validación/restauración del token, expiración, login, logout y respuesta a 401/403. La gestión de productos, categorías e imágenes conserva estado local de formulario y sus operaciones.
- `useFavorites` poseerá persistencia local y operaciones para alternar favoritos, conservando la clave y el formato existentes. `useFavoriteProducts` cargará las fichas vigentes con el servicio actual y expondrá carga/errores de la vista. `useProductComparison` controlará la selección de hasta tres IDs y derivará los productos comparados; `ProductComparison` solo los presentará.
- `ProductCard` permanecerá en la funcionalidad `products` y se exportará desde su entrada pública porque catálogo, favoritos y administración lo consumen. Esas funcionalidades no importarán archivos internos de `products`.
- `useProductDetail` poseerá carga de detalle y galería y estados de error. El retorno a catálogo conservará filtros y página.
- Los componentes presentacionales recibirán datos y acciones por props. Los servicios de producto e imágenes viven en `features/products/services`; autenticación y contacto quedan junto a sus features. `categoryService` permanece en `shared/services` porque lo consumen catálogo público y administración. Todos usan el único cliente `shared/api/apiClient.js`. Las features externas usan el índice público de productos; no importan internals del feature. Endpoints, payloads y tratamiento base de transporte se conservan.

Se usará un hook antes que Context para compartir estado. Hoy el token y sus callbacks pasan del root directamente a cada pantalla administrativa; esa profundidad no justifica Context. Si al extraer `AdminLayout` o subárboles se comprueba prop drilling a través de varias capas, se reconsiderará un `AdminSessionContext` acotado y probado, sin llevar filtros o datos de catálogo a contexto global.

### Navegación y estilos

Se conservará el mecanismo Hash actual, incluyendo `#admin`, `#coleccion`, `#contacto`, la entrada/salida administrativa, scroll a la colección y retornos desde detalle. `app/navigation/useHashNavigation.js` aislará la lectura y escritura del navegador y permitirá probarla sin repartir accesos directos a `window.location` por las funcionalidades.

React Router queda postergado. Hoy las anclas públicas y el acceso `#admin` son contratos existentes; no hay una necesidad demostrada de rutas anidadas o deep links de pantalla que justifique agregar una dependencia y cambiar semántica de historial.

Los tokens, resets, tipografía y reglas realmente globales permanecen en `index.css`. Las reglas específicas de componentes se conservan en `App.css` durante este change: dos rondas de QA visual detectaron regresiones al migrarlas a CSS Modules, se revirtieron las referencias y estilos, y el propietario confirmó después nueve comprobaciones visuales satisfactorias. Por decisión del propietario, CSS Modules se posterga a un change OpenSpec independiente de Mobile First/UI/UX con regresión visual. No se cambia la cascada aprobada para cerrar este change.

### Backend por capas e inversión de dependencias

Se mantiene `routes -> controllers -> services -> repositories`; configuración, PostgreSQL y Cloudinary permanecen como infraestructura. Rutas/controller adaptan HTTP, los servicios contienen reglas y coordinación, y repositorios contienen SQL.

La revisión ya encuentra acoplamientos de servicios a módulos concretos de persistencia/proveedor y configuración. En implementación, primero se mapearán importaciones y pruebas por caso de uso. Si un acoplamiento bloquea pruebas aisladas o sustitución segura, se probará una factory/composición JavaScript pequeña en el servicio afectado, con adapters actuales por defecto y sustitutos en tests. No se introducirá un contenedor global ni se moverán capas. Si el ajuste requiere cambiar endpoints, payloads, reglas o esquema, se detendrá y se pedirá una actualización del alcance.

### Resultado de la auditoría backend — 2026-12-31

La auditoría confirmó que la arquitectura por capas es adecuada para el tamaño actual del backend y debe conservarse. El flujo observado mantiene `routes → controllers → services → repositories`; los servicios coordinan reglas, los repositorios encapsulan SQL, y la configuración, middlewares e integración Cloudinary tienen módulos propios. Las transacciones de `productImage.repository.js` y el índice parcial de una imagen principal por producto protegen la consistencia dentro de PostgreSQL. No se justificó introducir factories, contenedor IoC ni una reestructuración estructural.

Se registraron defectos y riesgos acotados para trabajo futuro: conversión permisiva de strings a booleanos en `product.service.js`; comprobación de nombres de categoría no atómica y unicidad de base sensible a mayúsculas; falta de validación de `JWT_SECRET` durante el arranque; y consistencia PostgreSQL/Cloudinary basada en compensación y logs sin reconciliación duradera. Como deuda operativa se anotaron el rate limiter en memoria y la posible acumulación de claves vencidas, además del índice único de email redundante en la migración de usuarios. Estos puntos no requieren cambiar la arquitectura por capas y no se implementan en este change.

### Verificación sin cambiar contratos

Antes de mover módulos se registrarán los flujos de referencia y se ejecutarán los 72 tests backend, lint y build frontend. No existe un runner frontend configurado, por lo que no se instalará uno en este change; la regresión de UI se verificará con los tests disponibles, revisión de import graph y QA manual de flujos/viewport. Tras etapas backend se repetirá la suite completa. Las interfaces de servicios y payloads conservarán su forma para que cada movimiento tenga un diff pequeño.

## Risks / Trade-offs

- [Regresión] Al separar efectos de `App.jsx`, cargas en carrera, restauración de sesión, página/filtros o retornos pueden cambiar. → Mover un flujo por vez y verificar sus estados de carga/error y navegación antes del siguiente.
- [Regresión visual] CSS Modules y cambios de ubicación pueden alterar cascada, especificidad o responsive. → Mantener tokens/globales, migrar componente por componente y comparar desktop/tablet/móvil sin tocar valores de diseño.
- [Complejidad] Fragmentar componentes de 404/287 líneas puede crear muchos archivos pequeños. → Extraer por responsabilidad cohesiva y evitar archivos de una sola función trivial o capas sin consumidores.
- [Prop drilling] Context puede acoplar pantallas o rerenderizar todo el panel. → No introducirlo salvo evidencia tras separar layouts; limitarlo a sesión administrativa.
- [DIP backend] Inyección puede romper mocks y wiring actual. → Pilotear solo un servicio con dependencias demostrablemente acopladas, mantener adaptadores por defecto y ejecutar los 72 tests.
- [Pruebas frontend limitadas] No hay suite automatizada de componentes. → No agregar paquetes; incluir QA manual y tareas de regresión repetibles, y proponer infraestructura de pruebas por change separado solo si se necesita.

## Migration Plan

1. Establecer inventario de estados/efectos/imports y checklist de flujos; confirmar backend 72 tests, frontend lint/build y estado visual.
2. Separar navegación Hash y layouts público/administrativo, manteniendo `App.jsx` como composición.
3. Extraer hooks por orden de riesgo: catálogo/paginación, sesión admin, favoritos/comparación y detalle/galería; verificar cada flujo al terminarlo.
4. Mover componentes y servicios a sus features con imports explícitos, manteniendo nombres, contratos y cliente HTTP compartido.
5. Extraer estilos globales y pasar reglas locales a CSS Modules en lotes pequeños, comparando responsive.
6. Completar el mapa de dependencias backend y aplicar solo el seam mínimo aprobado por evidencia; repetir la suite tras cada ajuste.
7. Ejecutar regresión completa, lint/build, QA manual del catálogo y panel, actualizar SDD-PROGRESS y roadmap si cambian prioridades.

Cada etapa debe quedar en un estado compilable. Ante un cambio de comportamiento se revierte la etapa o se detiene para actualizar la spec antes de continuar. No hay migración de datos ni rollback de producción porque este change no altera persistencia ni despliegue.
