## Evidencia de QA manual

- Etapa 1: el propietario confirma cinco pruebas manuales satisfactorias (2026-12-15).
- Etapa 2: el propietario confirma seis pruebas manuales satisfactorias (2026-12-16).
- Estas aprobaciones se registran como evidencia informada por el propietario, no como ejecuciones propias del agente.

## 1. Línea base y límites

- [x] 1.1 Registrar la línea base antes de mover código: ejecutar la suite backend y confirmar 72 tests aprobados; ejecutar `npm run lint` y `npm run build` en frontend.
- [x] 1.2 Mapear estados, efectos, handlers e imports de `App.jsx` a los flujos de catálogo, sesión, favoritos/comparación y administración; verificar que cada elemento tenga un destino de feature en `design.md`.
- [ ] 1.3 Capturar rutas Hash, filtros/página, estados de carga/error, sesión y puntos visuales de referencia; guardar un checklist manual reutilizable para la regresión posterior.

## 2. Reducir responsabilidades de App.jsx

- [x] 2.1 Encapsular lectura y escritura de Hash en `app/navigation` y verificar `#admin`, anclas públicas, back desde detalle y cierre de sesión sin cambiar sus URLs o retornos.
- [x] 2.2 Extraer layouts público y administrativo y reducir `App.jsx` a composición; verificar navegación entre todas las secciones administrativas y la separación del hero.
- [x] 2.3 Extraer `useCatalog` para carga, filtros, categorías y paginación; verificar búsqueda, filtros combinados, reset a página 1, página fuera de rango y estados de error/vacío.
- [x] 2.4 Extraer `useAdminSession` para restauración, expiración, login, logout y errores 401/403; verificar acceso protegido, permisos y cierre por sesión inválida.
- [x] 2.5 Extraer `useFavorites`, `useFavoriteProducts` y `useProductComparison` para persistencia, carga de favoritos y selección de hasta tres; verificar localStorage y comparación según la aprobación manual del propietario para la etapa 2.
- [x] 2.6 Extraer `useProductDetail` para carga de detalle/galería, selección de imagen y errores, reutilizando una solicitud de ficha y otra de galería por producto.
- [x] 2.7 Registrar la confirmación del propietario de siete pruebas manuales post-hook: placeholder cuando no hay imagen, error de conexión `Failed to fetch` y otras cinco pruebas satisfactorias (sin desglose individual en la evidencia recibida).
- [ ] 2.8 Verificar específicamente, después de extraer el hook, una URL de imagen rota y confirmar que se muestra el fallback.

## 3. Organizar módulos por funcionalidad

- [x] 3.1 Mover componentes de catálogo y productos a sus features con exports públicos; verificar imports sin ciclos ni acceso de una feature a internals de otra.
- [ ] 3.2 Mover gestión administrativa, login, categorías e imágenes a módulos cohesivos, conservando props y contratos; verificar formularios, validaciones, mutaciones y errores administrativos.
- [ ] 3.3 Ubicar servicios HTTP y validaciones con su dominio y conservar un único `shared/api/apiClient.js`; verificar que servicios de dominio no dupliquen transporte ni manejo base de autenticación/errores.
- [ ] 3.4 Mantener Context fuera de la primera extracción; reconsiderar `AdminSessionContext` solo si el árbol resultante muestra prop drilling entre varias capas, y verificarlo con una justificación y prueba de rerender/flujo si se incorpora.
- [x] 3.5 Reorganizar la gestión de productos bajo `features/admin/products`; extraer estado/guardado/validación del formulario, carga/acciones de la lista y estado de vistas de productos en App, preservando callbacks, permisos y contratos existentes.
- [x] 3.6 Registrar las nueve pruebas manuales de administración de productos confirmadas como satisfactorias por el propietario el 2026-12-30; incluyen los flujos de alta/edición, validaciones, cambios de estado/publicación y actualización del catálogo definidos para la etapa.
- [x] 3.7 Reorganizar categorías e imágenes administrativas bajo features separadas; extraer carga, CRUD/estado de categorías y carga/subida/selección principal/eliminación de imágenes a hooks cohesivos que reutilizan los servicios existentes.
- [x] 3.8 Registrar la confirmación del propietario de QA satisfactorio de categorías, imágenes y refresco automático (2026-12-30); esta evidencia no cubre la verificación post-hook específica de URL de imagen rota de la tarea 2.8.

## 4. Aislar estilos

- [x] 4.1 Separar tokens, resets y reglas globales de estilos de componentes; mantener los valores de tipografía, colores y tokens de la línea base en `frontend/src/index.css`.
- [x] 4.2 Registrar la postergación de CSS Modules a un change OpenSpec independiente de Mobile First/UI/UX; esta iteración conserva `App.css` para reglas específicas y `index.css` para tokens y estilos globales.
- [x] 4.3 Revertir selectivamente la migración CSS Modules y conservar los selectores/clases de `c536f9e`, sin revertir hooks ni fallbacks funcionales.
- [x] 4.4 Registrar las dos regresiones visuales, revisar imports/clases/cascada y documentar la causa del selector `.back-link` eliminado; restaurar CSS y referencias estables.
- [x] 4.5 Registrar que el propietario confirma nueve comprobaciones visuales satisfactorias después del rollback (2026-12-31). Esta evidencia no reemplaza la verificación post-hook específica de URL de imagen rota, que sigue pendiente en 2.8.

## 5. Revisar límites del backend

- [ ] 5.1 Documentar el grafo real ruta/controlador/servicio/repositorio/configuración y revisar acoplamientos de persistencia, Cloudinary, configuración y handlers inline; verificar que cada hallazgo cite archivos y efecto en pruebas o sustitución.
- [ ] 5.2 Aplicar solo límites de dependencia mínimos respaldados por hallazgos, conservando las capas y contratos; verificar el servicio afectado con dobles de prueba y la suite backend completa.

## 6. Regresión y cierre documental

- [x] 6.1 Ejecutar la suite backend completa y confirmar 72 tests aprobados; ejecutar lint y build frontend, sin añadir dependencias ni un runner nuevo.
- [x] 6.2 Completar QA manual de catálogo, filtros, paginación, detalle/galería, favoritos/comparación, WhatsApp, login, formularios, categorías, imágenes, publicación, rutas protegidas y responsive; verificar consola y peticiones fallidas.
- [x] 6.3 Revisar diffs y contratos y ejecutar `git diff --check` y `openspec validate --all --strict`; verificar que no haya ciclos de dependencias ni cambios de API, base de datos o diseño.
- [x] 6.4 Registrar resultados y decisiones en `docs/sdd/SDD-PROGRESS.md`; actualizar el roadmap solo si la refactorización cambia prioridades o trabajo pendiente y verificar la documentación actualizada.
