## Evidencia de QA manual

- Etapa 1: el propietario confirma cinco pruebas manuales satisfactorias (2026-12-15).
- Etapa 2: el propietario confirma seis pruebas manuales satisfactorias (2026-12-16).
- Etapa 3: se verificó visualmente el fallback de la imagen principal de `Christian` al sustituir solo en el DOM de la sesión del navegador su `src` por una URL local inexistente; apareció «Sin imagen». Se recargó la página al finalizar. No se modificaron datos ni recursos persistentes (2026-12-31).
- Estas aprobaciones se registran como evidencia informada por el propietario, no como ejecuciones propias del agente.

## 1. Línea base y límites

- [x] 1.1 Registrar la línea base antes de mover código: ejecutar la suite backend y confirmar 72 tests aprobados; ejecutar `npm run lint` y `npm run build` en frontend.
- [x] 1.2 Mapear estados, efectos, handlers e imports de `App.jsx` a los flujos de catálogo, sesión, favoritos/comparación y administración; verificar que cada elemento tenga un destino de feature en `design.md`.
- [x] 1.3 Crear `docs/sdd/REGRESSION-CHECKLIST.md` reutilizable con rutas Hash, búsqueda/filtros/paginación, detalle/galería, sesión, administración, errores, responsive, estados hover/focus/disabled y comandos automatizados. Las referencias son verificables (`c536f9e`, CSS vigente y recurso hero); se aclara que no hay capturas versionadas de las nueve aprobaciones visuales.

## 2. Reducir responsabilidades de App.jsx

- [x] 2.1 Encapsular lectura y escritura de Hash en `app/navigation` y verificar `#admin`, anclas públicas, back desde detalle y cierre de sesión sin cambiar sus URLs o retornos.
- [x] 2.2 Extraer layouts público y administrativo y reducir `App.jsx` a composición; verificar navegación entre todas las secciones administrativas y la separación del hero.
- [x] 2.3 Extraer `useCatalog` para carga, filtros, categorías y paginación; verificar búsqueda, filtros combinados, reset a página 1, página fuera de rango y estados de error/vacío.
- [x] 2.4 Extraer `useAdminSession` para restauración, expiración, login, logout y errores 401/403; verificar acceso protegido, permisos y cierre por sesión inválida.
- [x] 2.5 Extraer `useFavorites`, `useFavoriteProducts` y `useProductComparison` para persistencia, carga de favoritos y selección de hasta tres; verificar localStorage y comparación según la aprobación manual del propietario para la etapa 2.
- [x] 2.6 Extraer `useProductDetail` para carga de detalle/galería, selección de imagen y errores, reutilizando una solicitud de ficha y otra de galería por producto.
- [x] 2.7 Registrar la confirmación del propietario de siete pruebas manuales post-hook: placeholder cuando no hay imagen, error de conexión `Failed to fetch` y otras cinco pruebas satisfactorias (sin desglose individual en la evidencia recibida).
- [x] 2.8 Verificar específicamente, después de extraer el hook, una URL de imagen rota y confirmar que se muestra el fallback. Verificado en Computer Use sobre el detalle de un producto existente; se forzó un fallo de carga temporal desde DevTools y se observó el placeholder «Sin imagen», sin cambiar el registro ni el recurso de Cloudinary.

## 3. Organizar módulos por funcionalidad

- [x] 3.1 Mover componentes de catálogo y productos a sus features con exports públicos; verificar imports sin ciclos ni acceso de una feature a internals de otra.
- [x] 3.2 Mover gestión administrativa, login, categorías e imágenes a módulos cohesivos, conservando props y contratos; verificar formularios, validaciones, mutaciones y errores administrativos. Evidencia: estructura actual por features y QA administrativo informado como satisfactorio por el propietario en las etapas correspondientes.
- [x] 3.3 Reubicar servicios HTTP por propiedad y uso: producto e imágenes en `features/products/services`, autenticación en `features/admin/auth/services`, contacto en `features/contact/services`, categorías compartidas en `shared/services` y transporte único en `shared/api/apiClient.js`. Se revisaron imports, contratos y ausencia de ciclos; el propietario confirma ocho pruebas satisfactorias del Smoke Test de servicios HTTP (2026-12-31), sin desglose individual adicional.
- [x] 3.4 Mantener Context fuera de la extracción; la revisión no encontró evidencia de prop drilling entre varias capas que justifique incorporarlo. No se agregó Context API.
- [x] 3.5 Reorganizar la gestión de productos bajo `features/admin/products`; extraer estado/guardado/validación del formulario, carga/acciones de la lista y estado de vistas de productos en App, preservando callbacks, permisos y contratos existentes.
- [x] 3.6 Registrar las nueve pruebas manuales de administración de productos confirmadas como satisfactorias por el propietario el 2026-12-30; incluyen los flujos de alta/edición, validaciones, cambios de estado/publicación y actualización del catálogo definidos para la etapa.
- [x] 3.7 Reorganizar categorías e imágenes administrativas bajo features separadas; extraer carga, CRUD/estado de categorías y carga/subida/selección principal/eliminación de imágenes a hooks cohesivos que reutilizan los servicios existentes.
- [x] 3.8 Registrar la confirmación del propietario de QA satisfactorio de categorías, imágenes y refresco automático (2026-12-30). La verificación específica posterior de URL rota quedó cubierta separadamente en 2.8 el 2026-12-31.

## 4. Aislar estilos

- [x] 4.1 Separar tokens, resets y reglas globales de estilos de componentes; mantener los valores de tipografía, colores y tokens de la línea base en `frontend/src/index.css`.
- [x] 4.2 Registrar la postergación de CSS Modules a un change OpenSpec independiente de Mobile First/UI/UX; esta iteración conserva `App.css` para reglas específicas y `index.css` para tokens y estilos globales.
- [x] 4.3 Revertir selectivamente la migración CSS Modules y conservar los selectores/clases de `c536f9e`, sin revertir hooks ni fallbacks funcionales.
- [x] 4.4 Registrar las dos regresiones visuales, revisar imports/clases/cascada y documentar la causa del selector `.back-link` eliminado; restaurar CSS y referencias estables.
- [x] 4.5 Registrar que el propietario confirma nueve comprobaciones visuales satisfactorias después del rollback (2026-12-31). La evidencia informada por el propietario se registra aparte de la verificación específica de URL rota en 2.8; no se dispone de capturas versionadas de las nueve comprobaciones.

## 5. Revisar límites del backend

- [x] 5.1 Documentar el grafo real ruta/controlador/servicio/repositorio/configuración y revisar acoplamientos de persistencia, Cloudinary, configuración y handlers inline. La auditoría del 2026-12-31 está registrada en `SDD-PROGRESS.md` y `design.md`, con evidencia, impacto, prioridad y propuesta.
- [x] 5.2 Evaluar ajustes mínimos de inversión de dependencias. Decisión aprobada: conservar la arquitectura por capas actual; no se identificó una necesidad demostrable de un seam adicional para pruebas o sustitución, por lo que no se modificó código backend ni contratos.

## 6. Regresión y cierre documental

- [x] 6.1 Ejecutar la suite backend completa y confirmar 72 tests aprobados; ejecutar lint y build frontend, sin añadir dependencias ni un runner nuevo.
- [x] 6.2 Completar QA manual de catálogo, filtros, paginación, detalle/galería, favoritos/comparación, WhatsApp, login, formularios, categorías, imágenes, publicación, rutas protegidas y responsive; verificar consola y peticiones fallidas.
- [x] 6.3 Revisar diffs y contratos y ejecutar `git diff --check` y `openspec validate --all --strict`; verificar que no haya ciclos de dependencias ni cambios de API, base de datos o diseño.
- [x] 6.4 Registrar resultados y decisiones en `docs/sdd/SDD-PROGRESS.md`; actualizar el roadmap solo si la refactorización cambia prioridades o trabajo pendiente y verificar la documentación actualizada.
