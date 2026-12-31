## Preparación de cierre y auditoría backend — 2026-12-31

**Estado:** se registró el resultado de la auditoría y se verificó el fallback ante URL rota. La arquitectura backend por capas se conserva; el change aún tiene tareas pendientes y no se archiva.

- Arquitectura revisada: `routes → controllers → services → repositories`, con configuración, middlewares e integración Cloudinary separadas. Es proporcional al tamaño actual; la auditoría no justificó una reestructuración ni nuevos seams de inversión de dependencias. No se modificaron backend, API, base de datos ni dependencias.
- Defectos/riesgos previos al release agregados al roadmap: validar booleanos de producto, validar `JWT_SECRET` al arranque y garantizar unicidad de categorías sin distinguir mayúsculas, considerando datos existentes. Deuda operativa: reconciliación Cloudinary, alcance multi-instancia y claves vencidas del rate limiter, e índice redundante de email.
- Fallback de URL rota: Computer Use verificó el detalle de `Christian`; se forzó un fallo temporal de `src` en el DOM mediante DevTools, se vio «Sin imagen» en la imagen principal y luego se recargó la aplicación. No se alteraron registros ni recursos persistentes. Los `HEAD` de las imágenes guardadas consultadas respondieron 200; la prueba fue una simulación temporal de fallo.
- Navegación inicial `/#coleccion`: la incidencia anterior de mostrar primero el hero no se reprodujo al cargar directamente ese hash; la vista quedó en el catálogo. El retorno a colección mantiene el `replaceState` y `scrollIntoView` que ya existían en la versión estable. No se atribuye una regresión sin evidencia reproducible.
- Regresión final del 2026-12-31: backend **5 suites / 72 tests**, frontend ESLint y build, `openspec validate --all --strict` (**7/7**) y `git diff --check` aprobados.
- OpenSpec: 2.8, 3.2, 3.4, 5.1 y 5.2 quedan respaldadas con evidencia. Permanecen pendientes 1.3 (checklist de regresión reutilizable específico) y 3.3 (servicios HTTP aún bajo `frontend/src/services/`). CSS Modules queda explícitamente postergado a un change independiente de Mobile First/UI/UX.
- Current State: rama `refactor/showroom-architecture`, HEAD `0969eef`; `origin/main` actualizado mediante fetch, 5 commits ahead / 0 behind; sin upstream configurado. Se preservó `showroom-documentacion.tar.gz` sin seguimiento. No se realizó commit, push, merge ni archive en esta sesión.

## Cierre de estilos frontend y CSS Modules postergados — 2026-12-31

**Estado:** rollback de estilos CSS Modules validado visualmente; el propietario confirma **nueve comprobaciones satisfactorias** posteriores al rollback. CSS Modules queda postergado a un change OpenSpec independiente de Mobile First/UI/UX.

- Se conservaron en `App.css` los selectores y breakpoints de catálogo, ProductCard, ProductDetail y administración de `c536f9e`. `index.css` concentra tokens, reset, tipografía y estilos globales equivalentes. El diff funcional de JSX respecto a `c536f9e` no contiene cambios causados por CSS Modules; hooks, fallback de imagen y galería aprobados se mantienen.
- QA: evidencia informada por el propietario, no ejecución propia de nueve pruebas. Computer Use permitió inspección visual desktop después del rollback; no se documentan valores de `getComputedStyle()`. La URL de imagen rota posterior a `useProductDetail` carece de evidencia específica y sigue pendiente en OpenSpec 2.8.
- Se actualizaron `design.md`, la spec y `tasks.md` para dejar claro que el cambio activo preserva estilos específicos en `App.css`; la extracción a CSS Modules no es criterio de cierre de esta iteración. No se alteraron contratos, funcionalidad, backend, base de datos ni dependencias.
- La decisión del propietario sobre Mobile First, React Icons, accesibilidad, UI/UX y regresión visual permanece registrada en el roadmap para el change futuro independiente.
- Regresión automatizada del 2026-12-31: backend **5 suites / 72 tests**, frontend ESLint y build, OpenSpec strict (**7/7**) y `git diff --check` aprobados.
## Segunda regresión visual y restauración selectiva — 2026-12-31

**Estado:** segunda ejecución de QA visual reportada por el propietario como insatisfactoria. Se volvió a detener la migración CSS Modules y se restauraron las clases y reglas previas de `ProductCard` y `ProductDetail` desde `c536f9e`, manteniendo hooks, fallback y comportamiento funcional. Quedan pendientes las nueve verificaciones visuales completas y su aprobación.

- Current State verificado: rama `refactor/showroom-architecture`, directorio `C:\Proyectos\Showroom-Leather-Node-React`, HEAD `c536f9e`. El archivo untracked `showroom-documentacion.tar.gz` y los demás cambios locales se preservaron.
- Vite PID 500 respondía en `localhost:5173`; la ruta del ejecutable apuntaba a `frontend/node_modules/vite` y los módulos fuente en `/src/features/products/components/` devolvían HTTP 200 con el contenido actual. Se detuvo y reinició desde `frontend` (`npm run dev -- --host localhost`) y se hizo recarga forzada con `Ctrl+Shift+R`. No era una respuesta de otra raíz ni un recurso viejo en caché.
- El CSS generado incluía clases de ambos CSS Modules y JSX consumía claves válidas. No obstante, la conversión no preservó todos los contratos de selectores. Además de la especificidad de descendientes de ProductCard, se había eliminado `.back-link` del CSS global mientras ProductDetail y FavoritesPage seguían referenciando esa clase global. Ese botón quedaba con apariencia del navegador. Esta causa adicional no estaba resuelta por el ajuste previo de especificidad.
- RCA ampliado: `.card button` desplazaba propiedades de botones locales menos específicos; el wrapper de imagen perdía display/width/margin/padding, afectando el área efectiva de imagen y fallback. El selector `.back-link` ausente explica botones de retorno sin estilo. La evidencia visual en desktop tras recarga mostró, además, el hero antes del catálogo al cargar directamente `#coleccion`; al activar el enlace, el catálogo se posicionó correctamente. Se registra como observación de navegación/hidratación existente que requiere contraste con una línea base, no como fallo atribuible al CSS.
- Como no se pudo obtener `getComputedStyle()` de DevTools mediante Computer Use, no se declara una lectura computada. Se eligió el fallback seguro indicado: restaurar en `App.css` las reglas de tarjeta/detalle y breakpoints del commit estable, volver a las clases globales originales en ambos JSX y quitar los dos CSS Modules de esta migración. Los estilos globales base permanecen en `index.css`; hooks, `ImageWithFallback`, galería y estado no se revirtieron.
- Verificación visual propia después de reinicio y recarga forzada: en desktop, catálogo con tres columnas, tarjetas alineadas, dimensiones de imagen/placeholders, y detalle con retorno, galería y WhatsApp se muestran con los selectores restaurados. No se completaron comparaciones tablet/móvil ni la lista completa de nueve verificaciones; el QA no se declara aprobado.
- Validaciones automatizadas posteriores a la restauración: backend **5 suites / 72 tests**, ESLint, build, OpenSpec strict (**7/7**) y `git diff --check` aprobados. Sin dependencias, cambios backend/API/base de datos, commit, push, merge ni archive.
## RCA de regresión visual CSS Modules — 2026-12-31

**Estado:** QA visual informado por el propietario: **2 de 9 verificaciones aprobadas**. La migración no se considera visualmente aceptada; se detuvo toda migración adicional de estilos.

- La salida de Vite confirma que `ProductCard.module.css` y `ProductDetail.module.css` se importan y generan clases locales, y que JSX consume las claves correspondientes. No se encontró una clase inexistente ni un import CSS ausente. Los valores de imágenes/placeholders y breakpoints (680/420 px; detalle 440/340 px) coinciden con `App.css` del commit de referencia `c536f9e`.
- Causa raíz en `ProductCard`: al traducir selectores descendientes a CSS Modules, `.product-card .product-card__image-button`, `.product-card .favorite-toggle` y `.product-card .product-card__view` se redujeron a selectores locales de una clase. El selector local `.card button` (una clase y un elemento) quedó más específico y desplazó reglas de reset/dimensiones, padding, margen y bordes de los botones de imagen, favorito y detalle. El botón de imagen altera el ancho disponible y la presentación de la imagen y su placeholder. La evidencia y la corrección están en `ProductCard.module.css`.
- Se elevó la especificidad local con `.card .imageButton`, `.card .favoriteToggle`, `.card .favoriteToggleActive` y `.card .view`, equivalente a las relaciones anteriores. `ProductDetail.module.css` tiene correspondencia entre sus claves y el JSX, conserva dimensiones y estados, y no contiene el selector genérico descendiente que causó la colisión; no requirió cambios funcionales.
- Pendiente repetir las nueve verificaciones visuales en desktop, tablet y móvil. No se declara corregido el resultado visual hasta recibir esa evidencia. No se instalaron dependencias ni se modificaron backend, API o base de datos.
- Decisión del propietario (2026-12-31): adoptar Mobile First, evaluar React Icons, mejorar accesibilidad y UI/UX y agregar pruebas de regresión visual en un **change OpenSpec independiente**. La decisión quedó en el roadmap; no se implementa en este change.
## Organización incremental de estilos — 2026-12-30

**Estado:** primera tanda de estilos globales y de componentes aislada; validación automatizada aprobada. La revisión visual manual de desktop, tablet y móvil queda pendiente.

- `frontend/src/index.css` ahora concentra los tokens de diseño, reset, tipografía base, reglas globales de controles, foco y `.eyebrow`; se conservaron sus valores existentes y se trasladó el fondo/color global del body desde `App.css`.
- Los estilos específicos de `ProductCard` y `ProductDetail` viven junto a los componentes en `ProductCard.module.css` y `ProductDetail.module.css`. Se conservaron declaraciones de dimensiones, colores, hover/selección y breakpoints de 680/420 px. `.product-card` mantiene su clase global para la regla contextual compartida de favoritos; `.back-link`, `.whatsapp-button` y `.eyebrow` siguen globales porque se reutilizan fuera del detalle.
- `App.css` pasó de **191 a 124 líneas**; `index.css`, de **13 a 23 líneas**. La migración de estilos específicos restantes y la comparación visual por tamaño siguen pendientes en OpenSpec 4.2. No se cambiaron datos, API, backend ni dependencias.
- Regresión del 2026-12-30: backend **5 suites / 72 tests**, frontend lint, build, OpenSpec estricto (**7/7**) y `git diff --check` aprobados. No se ejecutó QA visual con Computer Use en esta tanda.
- La etapa de categorías e imágenes se registró en el commit funcional local `c536f9e`; el propietario confirmó el QA de categorías, imágenes y refresco automático. La URL de imagen rota post-hook sigue sin evidencia específica y permanece pendiente en OpenSpec 2.8.
# Showroom Leather — SDD Progress

## Cuarta etapa de refactorización arquitectónica — 2026-12-16

**Estado:** gestión administrativa de productos reorganizada y separada por responsabilidades; validación automatizada aprobada. El propietario confirma nueve pruebas manuales satisfactorias el 2026-12-30.

- `ProductForm` y `ProductManager` se ubican en `frontend/src/features/admin/products/components/`. El formulario delega estado y operaciones a `hooks/useProductForm.js`, y reglas puras/mensajes de validación a `validation/productForm.js`. El gestor delega carga, activación/desactivación y mensajes a `hooks/useAdminProductList.js` y conserva sus controles de presentación.
- `useAdminProductManagement.js` concentra el estado del formulario de producto, producto editado y filtros/página del gestor que antes residía en `App.jsx`. `App` mantiene composición, layouts y coordinación con sesión/catálogo/categorías/imágenes. El componente pasó de **260 a 253 líneas**; `ProductForm` pasó de 404 a 244 líneas y `ProductManager` de 264 a 188 líneas. Sin cambios de CSS ni de diseño.
- Se preservan los servicios HTTP existentes y sus métodos/payloads, validaciones actuales, detección de cambios, refresco de catálogo después de guardar, manejo de 401/403 y bloqueo de envío repetido; se agregó un guard síncrono con `useRef` además del estado `loading` del formulario.
- Regresión ejecutada el 2026-12-16: backend **5 suites / 72 tests**, frontend lint y build aprobados; `openspec validate --all --strict` (**7/7**) y `git diff --check` aprobados. No se agregaron dependencias y no se modificaron backend, API o base de datos.
- QA manual: el propietario confirma **nueve pruebas satisfactorias** de administración de productos (2026-12-30), incluyendo el alcance documentado en OpenSpec: alta/edición, validación y detección visual de cambios, control de envío, estados y publicación, refresco del catálogo y autorización. Esta es evidencia informada por el propietario, no una ejecución nueva del agente.
- La tercera etapa se registró en el commit funcional local `d840d31`. La cuarta etapa se registró en el commit funcional local `07a0d7d`; categorías e imágenes se continúan en la quinta etapa.

## Quinta etapa de refactorización arquitectónica — 2026-12-30

**Estado:** categorías e imágenes administrativas reorganizadas por funcionalidad; regresión automatizada aprobada. El propietario confirma QA satisfactorio de categorías, imágenes y refresco automático.

- `CategoryManager` pasó a `features/admin/categories/components/CategoryManager.jsx`; `useAdminCategories.js` concentra carga, formulario, creación/edición y activación/desactivación. `ProductImageManager` pasó a `features/admin/images/components/ProductImageManager.jsx`; `useAdminProductImages.js` concentra carga, validación de presencia del archivo, subida, selección principal, eliminación, estados pendientes y errores.
- Ambas features exponen sus entradas en `features/admin/{categories,images}/index.js` y se integran desde el export público de `features/admin`. `App.jsx` conserva la coordinación de navegación, token y refresco del catálogo/categorías; quedó en **253 líneas antes y 253 después**. No se cambiaron CSS, servicios, API, backend, base de datos ni dependencias.
- Regresión del 2026-12-30: backend **5 suites / 72 tests**, frontend lint y build aprobados; OpenSpec estricto (**7/7**) y `git diff --check` aprobados.
- QA manual: el propietario confirma como satisfactorias las pruebas de categorías, imágenes y refresco automático (2026-12-30). Es evidencia informada por el propietario, no una nueva ejecución del agente. La verificación post-hook de una URL de imagen rota permanece pendiente en OpenSpec 2.8: no hay evidencia específica para ese caso y la aprobación de esta etapa no la incluye.
- Las etapas de productos y categorías/imágenes quedaron registradas en los commits funcionales locales `07a0d7d` y `c536f9e`, respectivamente.

## Tercera etapa de refactorización arquitectónica — 2026-12-16

**Estado:** extracción de `useProductDetail` implementada y revisada; regresión automatizada aprobada. El propietario confirma siete pruebas manuales de esta etapa. La verificación post-hook de una URL de imagen rota queda pendiente.

- El hook coordina en paralelo una solicitud de detalle y una de galería por `productId`, conserva carga/error separados y selecciona la imagen principal disponible. La limpieza del efecto evita aplicar respuestas tardías tras cambiar de producto. La revisión confirmó una pareja de solicitudes por montaje/cambio de producto, sin refetch adicional; React StrictMode puede repetir efectos en desarrollo, como ya ocurría con la lógica original.
- `ProductDetail` queda enfocado en presentación y conserva `ImageWithFallback`, el control de favoritos y el enlace de WhatsApp. `App.jsx` no cambió: queda en **260 líneas antes y después** y mantiene el estado de navegación/contexto del catálogo.
- Regresión del 2026-12-16: backend **5 suites / 72 tests**, frontend lint y build aprobados. OpenSpec `validate --all --strict` (**7/7**) y `git diff --check` aprobados.
- QA manual: el propietario confirma siete pruebas satisfactorias. Evidencia especificada: placeholder cuando no hay imagen, error de conexión `Failed to fetch` y otras cinco pruebas satisfactorias. No consta una verificación de URL de imagen rota posterior a la extracción. Se intentó comprobarla con Computer Use, pero Chrome reportó entrada del usuario y cambió a Gmail; se detuvo la interacción sin modificar datos. Esa verificación queda pendiente.
- Revisión de errores: un fallo de ficha se muestra en el detalle; un fallo de galería conserva la ficha y se informa por separado. El servicio existente entrega errores `Error` con mensaje. Mejora futura de UX registrada: sustituir `Failed to fetch` por un mensaje amigable en español y evaluar un botón «Reintentar»; no se implementa en esta etapa.
- Sin cambios de API, backend, base de datos, servicios existentes, contratos ni dependencias. La extracción se registra en un commit funcional separado antes de iniciar la cuarta etapa.
## Segunda etapa de refactorización arquitectónica — 2026-12-15

**Estado:** extracción de catálogo, favoritos y comparación aplicada; regresión automatizada aprobada y seis pruebas manuales de etapa 2 confirmadas por el propietario el 2026-12-16. No se ejecutaron mutaciones ni se cambió el almacenamiento preexistente.

- `App.jsx`: **478 → 260 líneas**. `useCatalog` concentra carga de catálogo/categorías, filtros, reinicio de página, corrección de página fuera de rango y refresco; `CatalogPage` presenta filtros, resultados, errores y paginación. El hook permanece montado en `App` para conservar filtros y página al navegar al detalle.
- `useFavorites` conserva la clave existente `showroom-leather:favorites:v1`; `useFavoriteProducts` carga fichas guardadas y `useProductComparison` limita selección a tres. `ProductComparison` queda como presentación. El estado de comparación permanece en la vista de favoritos, como antes.
- Se reorganizaron `ProductCard` y `ProductDetail` en `features/products` con export público; `FavoritesPage` y comparación quedan en `features/favorites`; la vista de catálogo y `useCatalog` en `features/catalog`. Se reutilizaron los servicios actuales sin mover ni cambiar sus contratos.
- QA manual: el propietario confirma **seis pruebas satisfactorias de la segunda etapa** (2026-12-16). Esta evidencia corresponde a confirmación del propietario, no a una nueva ejecución automatizada del agente. En la observación anterior con Computer Use se vieron 9 productos, filtros, paginación y 1 favorito preexistente; se detuvo la interacción al detectarse entrada del usuario.
- Regresión: backend **5 suites / 72 tests**, frontend lint, build, OpenSpec `validate --all --strict` (**7/7**) y `git diff --check` aprobados.
- Al cierre de la segunda etapa, `useProductDetail` seguía pendiente; su extracción se implementa y registra en la tercera etapa. Sin dependencias nuevas, cambios de API/base de datos ni alteraciones visuales intencionales.
## Primera etapa de refactorización arquitectónica — 2026-12-15

**Estado:** extracción incremental aplicada; validación automatizada aprobada; el propietario confirma posteriormente cinco pruebas manuales satisfactorias de esta etapa.

- Baseline previa y regresión posterior: backend **5 suites / 72 tests aprobados**, frontend lint y build aprobados; OpenSpec `validate --all --strict` aprobada (**7/7**) y `git diff --check` limpio.
- `App.jsx`: **588 → 478 líneas**. Se extrajeron navegación Hash (`frontend/src/app/navigation/useHashNavigation.js`), layout público y administrativo (`frontend/src/app/layouts/`) y sesión/autenticación (`frontend/src/features/admin/auth/hooks/useAdminSession.js`). Sin dependencias, cambios de API, base de datos ni diseño.
- Catálogo, favoritos, detalle y estado de vistas administrativas siguen en `App.jsx` como parte del refactor incremental; sus extracciones permanecen pendientes en OpenSpec.
- QA durante la primera ejecución mediante Computer Use: **BLOCKED** por `failed to activate captured window` y host de navegador no disponible. Posteriormente el propietario confirmó **cinco pruebas manuales de la primera etapa satisfactorias**; esa aprobación se registra como evidencia informada por el propietario, no como ejecución propia.
- No se modificaron ni incluyeron `showroom-documentacion.tar.gz`; no se realizó commit, push ni archive.


## Validación del formulario administrativo — 2026-12-15

**Estado:** validación de producto alineada al backend; el propietario confirma satisfactorias todas las pruebas manuales administrativas pendientes.

- Se marcaron como obligatorios nombre, categoría, material, color, talle, precio y stock; se validan antes de enviar, con mensajes accesibles por campo. Precio requiere ser mayor que cero y stock un entero no negativo. Se mantiene la validación del backend.
- QA manual administrativo (publicación/despublicación y visibilidad pública, imágenes, validaciones, categorías y responsive): **PASS, informado por el propietario el 2026-12-15**. Esta aprobación completa las pruebas que se habían detenido por problemas de navegación de Computer Use; queda registrada como confirmación del propietario, no como una nueva ejecución automatizada por el agente.
- Cleanup de esta sesión mediante servicios del backend sobre la base local `ShowroomLeatherDB`, confirmado por consulta posterior: el producto `QA-TEST-20261215-8742-Producto` queda inactivo y despublicado, y la categoría `QA-TEST-20261215-8742-Categoria-Editada` inactiva. Se preservaron las filas mediante soft-delete; no quedaron recursos de imagen QA.
- Regresión final del 2026-12-15: backend **5 suites / 72 tests**, frontend lint, build, OpenSpec `validate --all --strict` (**6/6**) y `git diff --check` aprobados. No hubo cambios de dependencias.

## Cierre OpenSpec showroom artesanal — 2026-12-15

**Estado:** change aprobado formalmente por el propietario, completado y archivado; specs sincronizadas.

- Aprobación humana final informada el 2026-12-15. Tareas y trazabilidad verificadas; QA administrativo aprobado por el propietario y QA/regresión técnica documentados.
- Se consolidó `showroom-presentation` en `openspec/specs/showroom-presentation/spec.md`, preservando todos los requisitos y escenarios. Change archivado en `openspec/changes/archive/2026-12-15-showroom-artesanal-frontend/` con todas las tareas completadas.
- Validación previa al archive: `openspec validate --all --strict` (**7/7**); tras el archive, validación estricta (**6/6 specs**) y `git diff --check` aprobados. Commit funcional de referencia: `b064874`. No se realizó merge ni deploy.

## Fallback de imágenes del catálogo — 2026-12-15

**Estado:** implementado y verificado localmente; sin commit.

- Se agregó `ImageWithFallback` y se reutilizó el placeholder artesanal existente en tarjetas, foto principal y miniaturas de galería. La comparación no muestra imágenes y los favoritos usan `ProductCard`, por lo que quedan cubiertos sin lógica duplicada. El fallback es markup local y no vuelve a solicitar otra imagen.
- QA visual con Computer Use en `Campera clásica premium`: la tarjeta, la foto principal y la miniatura rota muestran “Sin imagen”; la otra imagen de la galería continúa cargando. No se alteraron registros, URLs ni recursos Cloudinary.
- Validaciones: backend **5 suites / 72 tests aprobados**, frontend lint/build aprobados, `openspec validate --all --strict` (**6/6**) y `git diff --check` aprobados. Sin dependencias nuevas ni cambios de contrato; OpenSpec permanece sin archivar.

## Aislamiento de testing PostgreSQL y Cloudinary — 2026-12-15

**Estado:** configuración, guardias y validación local completadas.

- `backend/.env.test.example` versionable y `backend/.env.test` local ignorado. La contraseña se ingresa únicamente en `DATABASE_URL` del archivo local.
- `npm test`, `npm run test:migrate` y `npm run test:seed` comparten una guardia que limita localmente la conexión a `showroom_test_user@localhost:5432/showroom_test`; CI admite solo `ci_user@localhost:5432/showroom_ci`. Cloudinary exige marcadores ficticios y rechaza `CLOUDINARY_URL`.
- GitHub Actions usa los wrappers protegidos para migraciones, seed y suite backend. No se agregaron dependencias.
- Evidencia: conexión confirmada en `showroom_test` como `showroom_test_user`; cinco migraciones aplicadas; seed completado; backend **5 suites / 72 tests aprobados** tanto en ejecución serial como en `npm test` estándar (igual a CI). Un primer intento detectó email de seed distinto al que usan las pruebas; se alineó `SEED_ADMIN_EMAIL` con CI (`admin@showroom.com`) y se repitió el seed y la suite con éxito.
- Frontend lint/build, `openspec validate --all --strict`, simulación de guardia CI y `git diff --check`: aprobados. CI no se ejecutó en GitHub. Las pruebas no contactan Cloudinary real; no se declara QA manual. No se modificó la base de desarrollo.

## Cambio metodológico — 2026-12-11

Jira deja de utilizarse activamente y se conserva exclusivamente como registro histórico. OpenSpec gestiona contratos, changes y tareas; `SDD-PROGRESS.md` registra avances, decisiones y evidencias; `02_Product_Roadmap.md` gestiona backlog y prioridades; Git/GitHub proporciona versionado y trazabilidad. Se mantienen las aprobaciones humanas y los controles de tests, QA, commit, archive y push. Esta decisión no reabre el cierre histórico del MVP v1 ni cambia los estados Jira registrados en las entradas anteriores.

## Interfaz artesanal y mejoras del showroom — 2026-09-27

**Estado:** cambios aprobados visualmente por el developer en su entorno local; integración preparada en `feature/showroom-artesanal-ui`. En la revisión de 2026-09-27 no se identificó un work item Jira. Desde el cambio metodológico del 2026-12-11 Jira no es requisito operativo; la trazabilidad pendiente se gestiona en OpenSpec, SDD-PROGRESS y Git. El OpenSpec continúa activo y sin archivar.

- Portada artesanal, catálogo de seis prendas por página, tarjetas alineadas, foto y enlace de detalle, favoritos persistidos en el navegador y comparación de hasta tres prendas.
- Administración accesible mediante `#admin`, con gestión de productos como pantalla inicial, navegación activa y títulos de sección. La autenticación JWT y las rutas protegidas siguen en el backend.
- Cinco fallos de login por cuenta o treinta por IP bloquean durante quince minutos con HTTP 429 y `Retry-After`. El contador vive en memoria y no se comparte entre instancias.
- Enlaces de WhatsApp por producto y contacto general en el pie, con icono verde. La portada usa `frontend/public/assets/hero-artesanal.jpeg`.
- Verificación de esta integración: frontend `npm run lint` y `npm run build` aprobados; prueba unitaria del límite de login aprobada. Suite completa del backend no ejecutable aquí sin `DATABASE_URL`; QA manual previa del developer confirmó filtros, WhatsApp y navegación visual. No se declara QA de despliegue.

## Cierre técnico de consistencia de imágenes — 2026-09-23

**Change:** `close-mvp-image-consistency`
**Jira:** `SL-41` — "Cerrar consistencia de imágenes del MVP v1" — Done/Listo confirmado por el developer.
**Estado:** MVP v1 funcionalmente cerrado; SL-41 está Done/Listo, el OpenSpec fue archivado y los cambios fueron publicados.

### Evidencia automatizada

- Backend `npm test`: **71/71 tests aprobados**.
- Frontend `npm run lint`: **OK**.
- Frontend `npm run build`: **OK**.
- `git diff --check`: **OK**.
- OpenSpec strict: **OK**.

### QA manual aprobada

- Upload de imagen válida y aparición posterior al refetch.
- Mensaje `Imagen subida correctamente`.
- Cambio de imagen principal con una sola principal visible.
- Eliminación de imagen no principal.
- Eliminación de imagen principal con reasignación correcta.
- Botones de mutación bloqueados durante operaciones y protección observable contra clicks duplicados.
- Catálogo público y detalle con galería sin regresiones.
- Consola del navegador sin errores ni warnings.
- Productos y categorías: QA funcional aprobado.
- WhatsApp: QA aprobado en desktop, con destinatario y mensaje de producto correctos.
- Catálogo, búsqueda/filtros, detalle, login, administración y logout: aprobados.

### Limitación y riesgos residuales

- No se reprodujo manualmente el fallo de refetch posterior a una mutación exitosa. El comportamiento queda respaldado por la implementación y los tests; se registra como limitación de QA manual, no como fallo.
- Un cleanup fallido puede dejar un asset huérfano.
- Un destroy fallido después del commit PostgreSQL requiere reconciliación manual.

## QA técnico final MVP v1 — 2026-09-21

**Resultado:** verificación técnica y QA funcional final aprobados; el MVP v1 queda cerrado funcionalmente. Se revisaron la spec, los casos de uso, los registros de work items y el código actual. `FRONTEND-UI-CONTEXT.md` permanece untracked e intacto.

### Pruebas ejecutadas

- Backend `npm test`: 4 suites, 71/71 tests aprobados con Node 24 y PostgreSQL 18.3 temporal. Base vacía, unaccent, migraciones y seed de prueba; variables ficticias y carga de .env real deshabilitada. No se utilizó la base de desarrollo.
- Frontend `npm run lint` y `npm run build`: aprobados sobre el working tree, incluida la modificación local previa de App.jsx. No acredita QA manual ni validación exclusiva del HEAD publicado.
- Comprobación directa de errorHandler con NODE_ENV=production: error inesperado devuelve 500 genérico sin stack ni detalle interno.
- `git diff --check`: aprobado. No se cambiaron dependencias ni lockfiles.
- OpenSpec activos: ninguno; `main` sincronizada con `origin/main` (ahead/behind 0/0).

### Revisión de flujos y evidencia

| Flujo | Evidencia y límite |
| --- | --- |
| Catálogo, búsqueda, filtros, paginación | App.jsx y product.repository/service: búsqueda parametrizada con unaccent/ILIKE, filtros combinados, paginación y corrección de página; suite products y QA previo SL-30/SL-34. Límite backend 1–50, default 12; frontend solicita 4. |
| Detalle y galería | ProductDetail usa Promise.allSettled, muestra fallo de galería sin perder detalle, principal/miniaturas; suite products y QA SL-31/SL-36/SL-39. |
| WhatsApp | utils/whatsapp genera wa.me con mensaje codificado; ProductDetail consume whatsappUrl. Apertura y mensaje validados en desktop. |
| Login/logout, sesión y JWT | auth.service usa bcrypt.compare, firma JWT con expiración; auth.middleware verifica firma y rol; App valida /auth/me, limpia 401/403, conserva token en otros errores y cierra por exp. Suite auth y QA SL-33. Revocación avanzada sigue diferida. |
| Crear/editar productos | ProductForm, servicios y tests POST/PUT revisados; datos conservados en error y limpieza del alta tras éxito. Alta y edición validadas en QA funcional. |
| Categorías | CategoryManager, categoryService y rutas/service/repository soportan CRUD, activar/desactivar, 400/404/409 y JWT admin. CRUD y reactivación validados en QA funcional. |
| Imágenes | `close-mvp-image-consistency`: upload con compensación, delete PostgreSQL-first, destroy posterior, `setAsMain` transaccional, 71 tests y QA manual aprobada. La limitación de no reproducir manualmente el fallo de refetch queda registrada; los riesgos residuales de cleanup/destroy requieren reconciliación manual. |
| Actividad y visibilidad | Suite products verifica desactivación/reactivación, 401/403/404/409 y activo/publicado; reactivar no publica. |
| Navegación admin | App conserva estado de ProductManager, callbacks de regreso y refresco; navegación administrativa y logout aprobados en QA final. |

### Seguridad mínima

- .env de backend/frontend ignorados y no versionados; .env.example sin secretos reales. JWT_SECRET y Cloudinary provienen del entorno backend; frontend solo configura una URL pública.
- Búsqueda exacta de JWT_SECRET, CLOUDINARY_API_KEY/API_SECRET, DATABASE_URL, SEED_ADMIN_PASSWORD y TEST_ADMIN_PASSWORD locales en archivos versionados: sin coincidencias; valores no impresos. Revisión del estado actual, no auditoría del historial ni de secretos externos.
- bcrypt con costo 12 al crear admin/seed; comparación con bcrypt al login. Mutaciones de productos, categorías e imágenes y lecturas admin protegidas por authenticate/authorizeAdmin.
- CORS configurable mediante CORS_ORIGINS; producción no incluye stack en errores. No se comprobó una configuración desplegada de producción.
- No se realizaron operaciones reales contra Cloudinary; mocks y recorridos existentes conservados.

### Hallazgos y límites

- La carga de categorías en App.jsx informa errores solo por consola; el flujo de CRUD, reactivación y sincronización quedó validado funcionalmente.
- ProductForm recibe solo categorías activas desde App.jsx y el backend también rechaza categorías inactivas. La corrección está publicada y validada en el flujo administrativo.
- Los handlers con loading lo liberan en finally o tras resolver/rechazar la carga; apiClient no define timeout. No se garantiza liberación ante peticiones indefinidamente pendientes.
- El cambio `close-mvp-image-consistency` corrigió el orden delete PostgreSQL-first, agregó compensación y cobertura de fallos parciales. Un cleanup fallido puede dejar un asset huérfano y un destroy fallido posterior al commit PostgreSQL requiere reconciliación manual. El fallo de refetch posterior a una mutación exitosa no se reprodujo manualmente, pero está respaldado por implementación y tests.
- No se detectaron fallos en los comandos ejecutados ni en la QA funcional consolidada.

### Documentación y DoD

README completado con objetivo, stack, estructura, requisitos, instalación, variables sin secretos, migraciones/unaccent, seed, comandos, tests y estado del MVP. Spec corregida para reflejar la precarga administrativa actual y distinguir evidencia técnica/manual.

Se cierran README, protección de secretos, consistencia UI/PostgreSQL/Cloudinary y la QA funcional consolidada: **20/21 puntos DoD completos**, según el registro histórico de cierre. En ese momento el único punto sin evidencia formal era el estado de un eventual work item Jira general del MVP; SL-41 sí estaba confirmado como Done/Listo. El cambio metodológico de 2026-12-11 no reabre ni recalcula ese cierre.

## Fase actual

MVP v1 — Cerrado funcionalmente según evidencia histórica. La decisión metodológica de 2026-12-11 elimina Jira como requisito operativo y no reabre el cierre.

## Spec principal

`MVP-V1-FINAL-SPEC.md`

## Flujo SDD

1. Requirement
2. Current State
3. Gap Analysis
4. Implementation Plan
5. Implement
6. Verify
7. Regression
8. Actualizar OpenSpec y SDD-PROGRESS; roadmap si cambia el backlog
9. Commit

## Work Items históricos

### SL-30 — Agregar opción para limpiar filtros

**Estado:** Done

#### Implementación

- Se agregó la opción para limpiar búsqueda, estado y categoría.
- Se restablece `page` a 1.
- El `useEffect` existente realiza el refetch automáticamente.
- El botón queda deshabilitado cuando no existen filtros activos.

#### Verificación

- `npm run lint` ✅
- `npm run build` ✅
- Pruebas manuales de filtros individuales y combinados ✅

---

### SL-31 — Mostrar galería de imágenes en detalle de producto

**Estado:** Done

#### Requirement

El detalle público del producto debe mostrar todas las imágenes asociadas, con una imagen destacada y miniaturas navegables.

#### Current State

- `ProductDetail.jsx` ya consultaba el producto.
- Existía `getProductImages(productId)` en `productImageService.js`.
- El endpoint `GET /api/products/:productId/images` ya era público.
- El backend ya devolvía imágenes ordenadas y con `is_main`.

#### Gap

- No se mostraba la colección completa de imágenes.
- No existían miniaturas.
- No había selección local de imagen destacada.
- No había estilos responsive específicos para la galería.

#### Implementación

Archivos modificados:

- `frontend/src/components/ProductDetail.jsx`
- `frontend/src/App.css`

Cambios realizados:

- Se reutilizó `getProductImages(productId)`.
- Producto e imágenes se cargan en paralelo.
- La imagen con `is_main = true` se selecciona inicialmente.
- Si no existe principal, se usa la primera imagen.
- Se muestran miniaturas cuando hay más de una imagen.
- El click en una miniatura cambia solo la selección local.
- No se realizan escrituras al backend al navegar la galería.
- Se mantiene placeholder cuando el producto no tiene imágenes.
- Un error en la galería no bloquea los datos del producto.
- Se agregaron mejoras responsive y de accesibilidad.
- No fue necesario modificar backend.

#### Verificación técnica

- `npm run lint` ✅
- `npm run build` ✅

#### Pruebas manuales

- Producto con varias imágenes ✅
- Cambio de imagen destacada mediante miniaturas ✅
- Producto con una sola imagen ✅
- Producto sin imágenes / placeholder ✅
- Navegación entre productos ✅
- Responsive ✅

#### Resultado

SL-31 cumple los Acceptance Criteria definidos para la galería pública.

#### Finding relacionado

Se detectó que el endpoint público de imágenes podría permitir consultar imágenes de productos inactivos/no publicados conociendo su ID.

Este hallazgo queda fuera del alcance de SL-31 y debe registrarse para la fase de seguridad.

---

### SL-32 — Validar MVP en dispositivo móvil real

**Estado:** Done

#### Objetivo

Validar el MVP v1 en un dispositivo móvil real conectado a la misma red local que el entorno de desarrollo.

#### Ajustes necesarios para QA local

- Frontend iniciado con:
  - `npm run dev -- --host 0.0.0.0`
- Se utilizó la IP local de la PC para acceder desde el celular.
- El frontend consumió temporalmente la API mediante la IP local.
- CORS fue ajustado temporalmente para permitir el origen del frontend en red local.

#### Pruebas manuales

- Acceso al catálogo desde dispositivo móvil real ✅
- Carga de productos ✅
- Layout responsive del catálogo ✅
- Filtros y limpiar filtros ✅
- Detalle de producto ✅
- Galería y miniaturas ✅
- Login admin ✅
- Vista Gestionar productos ✅
- Edición de producto ✅
- Gestión de imágenes ✅
- Activar/desactivar producto ✅
- Logout ✅
- Sin scroll horizontal no deseado ✅
- Controles táctiles accesibles ✅

#### Resultado

SL-32 cumple los criterios definidos para validación mobile real del MVP v1.

#### Nota

Los valores de IP local y CORS utilizados para QA no deben quedar hardcodeados como configuración definitiva de producción.

La configuración final debería resolverse mediante variables de entorno.

---

### SL-33 — Revisar estrategia de persistencia de sesión en frontend

**Estado:** Done

#### Requirement

Mantener persistencia de sesión en frontend de forma consistente para el MVP v1, validando correctamente JWT inválidos, expirados o sin permisos de administrador.

#### Implementación

- Se mantiene `localStorage` para MVP v1.
- Se agregó validación inicial mediante `GET /api/auth/me`.
- Los controles administrativos permanecen ocultos hasta completar la validación.
- Solo usuarios activos con `role === "admin"` habilitan administración.
- Se centralizó `clearSession()`.
- `401` y `403` eliminan la sesión administrativa.
- `400`, `404`, `409`, `500` y errores de red no eliminan el token.
- Se agregó cierre local basado en el claim `exp`.
- Se centralizaron URL base, Bearer y manejo de respuestas mediante `ApiError`.
- Se eliminó la entrada duplicada `JWT_SECRET` de `.env.example`.

#### Verificación técnica

- Backend: 2 suites y 27 tests aprobados ✅
- Frontend `npm run lint` ✅
- Frontend `npm run build` ✅
- `git diff --check` ✅

#### Pruebas manuales

- Login admin + F5 conserva sesión ✅
- Token alterado se elimina y vuelve a modo público ✅
- Token expirado se elimina correctamente ✅
- `401` cierra sesión y oculta administración ✅
- `409` mantiene sesión y muestra error ✅
- Logout manual + F5 no restaura sesión ✅

#### Decisión

Se mantiene `localStorage` en MVP v1.

La estrategia avanzada con cookies `httpOnly`, refresh tokens y revocación de sesiones queda como deuda futura.

#### Resultado

SL-33 cumple los criterios definidos para persistencia y consistencia de sesión del MVP v1.

---

### SL-34 — Gestionar productos inactivos desde administración

**Estado:** Done

#### Requirement

El administrador debe poder visualizar productos activos e inactivos, desactivarlos y reactivarlos sin afectar el comportamiento del catálogo público.

#### Current State

- El backend ya soportaba soft delete mediante `DELETE /api/products/:id`.
- La desactivación establecía `is_active = false` e `is_published = false`.
- No existía listado administrativo de productos.
- No existía endpoint de reactivación.
- El frontend no permitía gestionar productos inactivos.

#### Gap

- Faltaba listar activos, inactivos, publicados y no publicados en administración.
- Faltaba reactivación.
- Faltaban acciones Activar/Desactivar en frontend.
- Faltaba refetch posterior.
- Faltaban tests de transición y autorización.

#### Implementación

Backend:

- Se agregó `GET /api/products/admin`.
- El endpoint está protegido por JWT y rol admin.
- Se agregó `PATCH /api/products/:id/activate`.
- Reactivar solo cambia `is_active = true`.
- No se republica automáticamente el producto.
- Se mantiene el soft delete existente.
- Se reutilizan búsqueda, filtros y paginación.

Frontend:

- Se agregó vista administrativa de productos.
- Se muestran por separado:
  - estado comercial;
  - Activo/Inactivo;
  - Publicado/No publicado.
- Se agregó acción Desactivar para productos activos.
- Se agregó acción Activar para productos inactivos.
- Los productos inactivos no ofrecen Editar ni Gestionar imágenes.
- Después de activar/desactivar se realiza refetch.
- Se corrige automáticamente la página si queda fuera de rango.
- Los errores mantienen visible el listado.

#### Verificación técnica

- Backend: 2 suites y 25 tests aprobados ✅
- Frontend `npm run lint` ✅
- Frontend `npm run build` ✅
- `git diff --check` ✅

#### Pruebas manuales

- Catálogo público sin login continúa funcionando ✅
- Admin puede abrir Gestionar productos ✅
- Se muestran activos, inactivos, publicados y no publicados ✅
- Desactivación sin F5 ✅
- Producto inactivo desaparece del catálogo público ✅
- Producto inactivo no ofrece Editar ni Gestionar imágenes ✅
- Reactivación sin F5 ✅
- Producto reactivado permanece No publicado ✅
- Editar y Gestionar imágenes reaparecen al reactivar ✅
- Publicación posterior desde Editar funciona según diseño ✅
- Filtros y paginación ✅

#### Fix posterior — navegación administrativa

Se detectó una pérdida de estado de navegación al desmontar `ProductManager`.

Cambios realizados:

- Se elevó a `App.jsx` el estado administrativo:
  - `search`
  - `status`
  - `categoryId`
  - `page`
- Se conserva página y filtros al volver desde:
  - Editar producto;
  - Gestionar imágenes.
- Se agregó `resetProductManagerState()`.
- El estado administrativo se reinicia al:
  - salir explícitamente al catálogo;
  - cerrar sesión;
  - iniciar una nueva sesión administrativa;
  - invalidarse la sesión mediante `401/403`.
- Cambiar filtros continúa restableciendo `page = 1`.
- Se mantiene la corrección automática cuando `page > totalPages`.

Verificación:

- `npm run lint` ✅
- `npm run build` ✅
- `git diff --check` ✅
- Pruebas manuales de navegación y paginación ✅
#### Fix posterior — sincronización con catálogo público

Se detectó que, después de activar o desactivar un producto desde administración, al volver al catálogo público podía seguir mostrándose información desactualizada hasta realizar F5.

Causa:

- `ProductManager` mantenía un contador de refresh propio.
- El catálogo público dependía del `refreshProducts` de `App.jsx`.
- Las mutaciones administrativas no notificaban al estado público.
- Al volver desde administración, el catálogo conservaba en memoria el listado anterior.

Cambios realizados:

- Al volver desde `ProductManager`, `App.jsx` incrementa el contador público `refreshProducts`.
- El catálogo realiza un nuevo `GET /api/products` sin requerir F5.
- Se reutiliza el mecanismo de refresh existente.
- No se agregó un nuevo `refreshKey`.
- No fue necesario modificar backend ni servicios.
- Se evita volver mientras una operación Activar/Desactivar está en curso.
- Se mantiene la corrección de paginación si la página pública queda fuera de rango.

Pruebas manuales:

- Desactivar producto y volver al catálogo: desaparece sin F5 ✅
- Reactivar/publicar y volver: aparece correctamente ✅
- Editar producto y volver: refleja los cambios ✅
- Filtros y paginación pública se mantienen consistentes ✅
- Última página se corrige si queda fuera de rango ✅
- Volver sin cambios mantiene catálogo correcto ✅

Verificación técnica:

- `npm run lint` ✅
- `npm run build` ✅
- `git diff --check` ✅

#### Resultado

SL-34 cumple los Acceptance Criteria definidos para la gestión de productos inactivos.

#### Decisión funcional

Reactivar un producto no lo publica automáticamente.

Flujo esperado:

`Activo + Publicado → Inactivo + No publicado → Activo + No publicado → Publicado manualmente desde Editar`

Esto evita publicar nuevamente un producto sin revisión administrativa previa.

---

### SL-36 — Restringir acceso público a productos no visibles

**Estado:** Done

**Change:** `restrict-public-inactive-product-access`

**Jira:** `SL-36`

#### Requirement

El detalle público y las imágenes de un producto solo deben ser accesibles cuando el producto está activo y publicado. Los productos inexistentes, inactivos y no publicados deben resultar indistinguibles para clientes públicos.

#### Current State

- El listado público ya filtraba por `is_active = true` e `is_published = true`.
- `GET /api/products/:id` consultaba por ID sin aplicar esas condiciones.
- `GET /api/products/:productId/images` validaba la existencia del producto sin comprobar su visibilidad pública.

#### Gap

Conocer un ID permitía obtener el detalle o los metadatos de imágenes de productos retirados del catálogo público.

#### Implementación

- Se agregó una consulta de repositorio específica para productos públicos por ID.
- La consulta exige simultáneamente `is_active = true` e `is_published = true`.
- El detalle público y la lectura pública de imágenes reutilizan esa consulta.
- Los productos inexistentes, inactivos y no publicados responden `404` con `Producto no encontrado`.
- `findById` conserva su comportamiento para los flujos administrativos.
- No se modificaron el esquema de base de datos, las dependencias ni la integración con Cloudinary.

#### Verificación automática

- Suite de productos: 31 tests aprobados.
- Suite completa del backend: 2 suites y 39 tests aprobados.
- Se cubrieron productos activos/publicados, inactivos, no publicados e inexistentes, IDs inválidos, acceso sin JWT y colección de imágenes vacía.
- Se verificó que las consultas no públicas usan el mismo contrato `404` y no devuelven metadatos de imágenes.

#### QA HTTP

- Detalle activo/publicado sin JWT: `200` ✅
- Imágenes de producto activo/publicado sin JWT: `200` ✅
- Detalle e imágenes de producto inactivo: `404` ✅
- Detalle e imágenes de producto no publicado: `404` ✅
- Detalle e imágenes de producto inexistente: `404` ✅
- IDs inválidos: `400` ✅
- Los fixtures temporales fueron eliminados al finalizar ✅

#### Resultado

El backend aplica de forma consistente la regla de visibilidad del catálogo a los endpoints públicos por ID, sin ampliar el alcance del MVP.

#### Regresión administrativa detectada durante QA

Al despublicar un producto y volver a editarlo desde Gestionar productos, el formulario quedaba vacío con `Producto no encontrado`.

Causa raíz:

- `ProductForm` reutilizaba `GET /api/products/:id` para cargar una edición administrativa.
- Ese endpoint pasó correctamente a usar `findPublicById` y, por contrato, oculta productos no publicados.
- El frontend mezclaba así una lectura pública con un flujo administrativo.

Corrección:

- Se reutiliza el objeto completo obtenido por `GET /api/products/admin`, endpoint existente de SL-34 protegido con JWT y rol admin.
- `ProductManager` pasa el producto seleccionado a `App` y `ProductForm` inicializa el formulario con esos datos.
- No se agregó un endpoint administrativo nuevo.
- `GET /api/products/:id` y `GET /api/products/:productId/images` conservan la protección pública mediante `findPublicById`.
- `findById` permanece disponible para validaciones y mutaciones administrativas.

Verificación de la corrección:

- Regresión backend: el listado administrativo devuelve productos activos no publicados a un admin autenticado ✅
- Autorización del listado administrativo: `401` sin JWT y `403` sin rol admin ✅
- Suite de productos: 31 tests aprobados ✅
- Suite completa del backend: 2 suites y 39 tests aprobados ✅
- Frontend `npm run lint` ✅
- Frontend `npm run build` ✅

QA manual recomendado:

- Despublicar un producto activo, volver a Gestionar productos y abrirlo nuevamente en Editar.
- Confirmar que el formulario conserva todos sus datos y muestra Publicado desmarcado.
- Guardar otra modificación y confirmar que el producto continúa no publicado.
- Confirmar desde una sesión pública que su detalle y sus imágenes responden `404`.
- Confirmar que un producto activo/publicado sigue abriendo su detalle e imágenes públicamente.

#### Resultado final

La protección pública y la edición administrativa quedan separadas: los productos no visibles continúan ocultos al público y los productos activos no publicados siguen siendo editables por administradores.

---

## Validación manual — navegación, paginación y sesión

### Catálogo público

- Estado inicial en página 1 ✅
- Filtros vacíos al iniciar ✅
- Paginación Anterior/Siguiente correcta ✅
- Cambiar filtros vuelve a `page = 1` ✅
- Limpiar filtros vuelve a `page = 1` y limpia `search` / `status` / `categoryId` ✅
- Búsqueda y filtros combinados funcionan ✅
- Página alta + filtro que reduce resultados corrige navegación ✅
- Entrar a detalle y Volver conserva página y filtros ✅
- F5 en catálogo reinicia página/filtros, aceptado para MVP ✅
- F5 desde detalle vuelve al catálogo público, aceptado para MVP ✅

### Administración de productos

- Estado inicial limpio ✅
- Filtros administrativos independientes del catálogo público ✅
- Cambiar filtros vuelve a `page = 1` ✅
- Editar + Volver conserva página y filtros ✅
- Gestionar imágenes + Volver conserva página y filtros ✅
- Logout + login reinicia gestor limpio ✅
- Activar/desactivar mantiene filtros y realiza refetch ✅
- Página fuera de rango se corrige ✅
- Producto inactivo solo ofrece Activar ✅
- Reactivar mantiene No publicado ✅
- Publicación manual posterior funciona ✅
- Error `409` mantiene la sesión ✅
- Error `401` / sesión expirada limpia la sesión y vuelve al modo público ✅

### Decisiones aceptadas para MVP v1

- Página y filtros públicos no persisten después de F5.
- Las vistas actuales no persisten mediante URL/routing.
- F5 desde una vista administrativa vuelve al catálogo público.
- React Router y persistencia de navegación mediante URL quedan como deuda futura.

---

### SL-37 — Separar estado comercial de publicación

**Estado:** Done

**Change:** `separate-product-commercial-status-from-publication`

**Jira:** `SL-37`

#### Causa

El producto permitía representar “no publicado” mediante `status = unpublished` y mediante `is_published = false`. PostgreSQL, el servicio de productos y distintos selectores del frontend aceptaban ambas representaciones, lo que permitía combinaciones conceptualmente contradictorias.

#### Implementación

- `status` acepta exclusivamente `available`, `reserved` y `sold` en PostgreSQL y en las validaciones de altas, ediciones y filtros.
- `is_published` permanece como única fuente de verdad para la visibilidad pública.
- Se retiró “No publicado” de los controles y traducciones de estado comercial del frontend; el checkbox y el indicador de publicación permanecen separados.
- No se cambiaron rutas, autorización, repositorios ni la semántica pública establecida por SL-36.
- No se agregaron dependencias.

#### Migración

- Audit previo de la base configurada: 0 productos reales con `status = unpublished`.
- La migración normaliza filas heredadas a `sold` cuando `stock = 0` o `available` cuando `stock > 0`, y fija `is_published = false`.
- El `CHECK products_status_check` se reemplazó por `available`, `reserved` y `sold`.
- Se verificó el ciclo `up/down/up` con fixtures controlados, preservación de filas válidas y rechazo PostgreSQL `23514` para `unpublished`.
- Los fixtures temporales de migración y QA fueron eliminados.
- El rollback restaura el dominio anterior, pero no reconstruye los valores ambiguos normalizados.

#### Verificación automática

- Suite enfocada de productos: 45 tests aprobados.
- Suite completa backend: 2 suites y 53 tests aprobados.
- Frontend `npm run lint`: aprobado.
- Frontend `npm run build`: aprobado.
- Se cubrieron los tres estados permitidos, rechazo de `unpublished`, filtros público/administrativo, independencia de publicación y regresión de visibilidad/autorización de SL-36.

#### QA HTTP

- Las seis combinaciones entre `available`/`reserved`/`sold` e `is_published` verdadero/falso conservaron ambos valores independientemente.
- Detalle e imágenes respondieron `200` para productos activos/publicados y `404` para activos/no publicados en los tres estados comerciales.
- Los filtros público y administrativo aceptaron los tres estados; el listado público conservó la condición de publicación.
- El listado administrativo continuó incluyendo productos no publicados con JWT admin.

#### QA manual aprobado

- El usuario confirmó la aprobación del QA manual el 2026-09-11.
- Solo se muestran Disponible, Reservado y Vendido como estados comerciales.
- Publicado permanece separado del estado comercial.
- Todas las combinaciones de `status` e `is_published` guardan correctamente y conservan sus valores al volver a editar.
- No se detectaron regresiones de SL-36.

#### Resultado final

SL-37 finalizado en Jira según confirmación del usuario. Implementación y QA completos; las 24/24 tareas de OpenSpec quedan completadas. El cambio permanece sin archivar y no se realiza commit en este cierre.

---

### SL-38 — Centralizar acciones administrativas de producto

**Estado:** Done

**Change:** `centralize-admin-product-actions`

**Jira:** `SL-38` — actualizado manualmente y en Listo/Finalizado, según confirmación del usuario.

#### Implementación

- Se retiraron únicamente `onEdit` y `onManageImages` de las tarjetas del catálogo en `frontend/src/App.jsx` (11 líneas eliminadas).
- Las tarjetas del showroom no muestran Editar ni Gestionar imágenes, aun con sesión admin; conservan los datos y la selección para abrir detalle.
- Se conservaron Nuevo producto, Gestionar productos, Gestionar categorías y Cerrar sesión.
- ProductManager conserva Editar, Gestionar imágenes y Desactivar para activos, y únicamente Activar para inactivos.
- No se modificaron ProductCard, ProductManager, backend, base de datos, autenticación, servicios, visibilidad pública ni dependencias.
- Se documentó la ubicación de acciones en `MVP-V1-FINAL-SPEC.md` y `08_Use_Cases.md`.

#### Verificación técnica

- Frontend `npm run lint`: aprobado.
- Frontend `npm run build`: aprobado.
- `git diff --check`: aprobado en la revisión de implementación.
- `openspec validate centralize-admin-product-actions --strict`: aprobado después de actualizar la documentación.
- Seguimiento OpenSpec: 13/13 tareas completas; QA manual (3.1–3.6) y actualización externa de Jira (4.3) completados según confirmación del usuario.
- Revisión estática de regresión: el catálogo conserva `product` y `onSelect`, filtros, paginación y detalle/Volver; ProductManager conserva sus callbacks, reglas de activación, filtros y página en App, regreso desde formulario/imágenes y refetch al volver al catálogo.
- Esta revisión de código no sustituye el QA interactivo ni demuestra persistencia o respuestas HTTP en ejecución.

#### QA manual aprobado

- El usuario confirmó que el QA manual de SL-38 fue completado correctamente.
- El catálogo principal no muestra Editar ni Gestionar imágenes con sesión admin.
- Los accesos globales administrativos continúan visibles.
- ProductManager conserva Editar, Gestionar imágenes y Activar/Desactivar.
- La navegación y sincronización entre edición, gestor y catálogo funcionan sin F5.
- Regresión SL-36 aprobada: productos no publicados continúan respondiendo 404 en detalle e imágenes públicas.
- Regresión SL-37 aprobada: solo existen Disponible, Reservado y Vendido como estados comerciales.
- Logout/login y controles administrativos funcionan correctamente.

#### Resultado final del QA

Implementación y QA de SL-38 aprobados. La evidencia manual proviene de la confirmación del usuario; no corresponde a una nueva ejecución del navegador por el agente.

#### Cierre final y alcance

- Jira SL-38 actualizado manualmente y finalizado según confirmación del usuario; no quedan tareas pendientes del change.
- Se conserva fuera de alcance la limitación previa del gestor de imágenes para productos no publicados: utiliza la lectura pública, cuyo contrato responde 404 para productos no visibles, según el análisis de design.md.

SL-38 fue commiteado en `a9a98ad` (`refactor: centralize admin product actions`) y archivado en `openspec/changes/archive/2026-09-11-centralize-admin-product-actions/`.

---

### SL-39 — Permitir gestión admin de imágenes en productos no publicados

**Estado:** Done. Implementación completada, pruebas automatizadas y QA manual aprobadas; OpenSpec archivado.

**Change:** `allow-admin-image-management-for-unpublished-products`

**Jira:** `SL-39` — Done/Listo según confirmación del usuario.

**Commit funcional:** `f6246bf` — `feat: allow admin image management for unpublished products`

**Archive commit:** `70b6c07` — `chore: archive admin image management change`

#### Problema

ProductManager ofrecía Gestionar imágenes para productos activos no publicados,
pero ProductImageManager cargaba la colección mediante el endpoint público. La
regla de visibilidad pública respondía correctamente `404`, impidiendo completar
el flujo administrativo.

#### Implementación

- Se agregó `GET /api/products/admin/:productId/images` con `authenticate` y
  `authorizeAdmin`.
- La lectura administrativa reutiliza `validateProductForImageChanges`, la misma
  validación de las mutaciones: inexistente → `404`; inactivo → `409`.
- Un producto activo puede listar sus imágenes aunque `is_published = false`.
- El endpoint público permanece sin cambios: solo expone imágenes de productos
  activos y publicados.
- ProductImageManager usa la lectura administrativa en la carga inicial y en los
  refetch posteriores a subir, marcar principal y eliminar.
- ProductDetail conserva la lectura pública.
- No se modificaron navegación, diseño visual, JWT global, Cloudinary, base de
  datos ni dependencias.

#### Verificación automática

- Backend `npm test`: 2 suites y 61 tests aprobados.
- Se cubrió público publicado/no publicado/inactivo; admin publicado/no
  publicado/sin imágenes/inactivo/inexistente/sin token/no admin.
- Regresión automatizada de subir, marcar principal y eliminar aprobada con
  Cloudinary simulado; no se realizó una operación real contra el proveedor.
- Frontend `npm run lint`: aprobado.
- Frontend `npm run build`: aprobado.
- OpenSpec strict: aprobado.

#### QA manual aprobado

- QA manual completado y aprobado según confirmación del usuario el 2026-09-17; esta actualización documental no implica una nueva ejecución de las pruebas.
- Público: activo/publicado → `200`; activo/no publicado, inactivo e inexistente → `404`.
- Admin: activo/publicado y activo/no publicado → `200`; inactivo → `409`; inexistente → `404`.
- Autorización: sin token → `401`; token válido con `role=customer` → `403`; token admin → acceso permitido.
- ProductManager permite gestionar imágenes de productos activos, incluidos los no publicados; los inactivos no muestran Gestionar imágenes.
- ProductDetail mantiene el comportamiento público.
- Subir, marcar principal y eliminar imágenes continúan funcionando correctamente.

#### Resultado del cierre técnico

- Implementación, pruebas automatizadas y QA manual completos y aprobados.
- OpenSpec: 14/14 tareas completas; todas las tareas 1.x, 2.x, 3.x y 4.x están completas. La tarea 4.3 se completa con la confirmación del usuario sobre Jira.
- `git diff --check`: aprobado; solo se informaron avisos de normalización LF/CRLF.
- Jira SL-39 completada según confirmación del usuario; no se realizó una actualización externa desde el agente.
- El cambio fue commiteado y archivado, sin tareas pendientes.

OpenSpec archivado en `openspec/changes/archive/2026-09-17-allow-admin-image-management-for-unpublished-products/`, con la spec principal sincronizada en `openspec/specs/admin-product-image-access/spec.md`.

---

### configure-github-actions-ci — Integración continua

**Estado:** implementación completada; CI en Linux por push a main y pull_request validado; fallos controlados backend/frontend, recuperación y QA final de infraestructura aprobados el 2026-09-18. Cierre funcional completo: 12/12 tareas. Contrato aprobado por instrucción explícita del developer en modo IMPLEMENT. Jira: Done/Listo, marcado manualmente por el developer según su confirmación del 2026-09-18; identificador no informado.

- Creado `.github/workflows/ci.yml`: push a main y PR hacia main, jobs backend/frontend independientes, Ubuntu 24.04, Node 24.x, npm ci y cache por lockfile.
- Backend: postgres:18 efímero con health check, unaccent, cinco migraciones sin .env, seed y npm test. Frontend: lint y build.
- Variables ficticias, permisos contents: read, acciones fijadas a SHA y checkout sin persistencia de credenciales. Se conservan las simulaciones existentes de Cloudinary; sin secretos reales, deploy ni cambios funcionales o de dependencias.

**Validación local:** actionlint aprobado (sin ShellCheck). En copia temporal de archivos versionados sin .env ni node_modules previos, Node 24.14.0: npm ci aprobado en ambos proyectos; PostgreSQL 18.3 temporal y aislado en Windows, desde base vacía, completó unaccent, migraciones y seed; backend 2 suites y 61/61 tests aprobados; frontend lint/build aprobados. No se utilizó la base de desarrollo del proyecto.

**Evidencia remota confirmada por el developer:** [GitHub Actions, run 35402784406](https://github.com/ChristianQuiroga/Showroom-Leather-Node-React/actions/runs/35402784406), disparado por push a main del commit `f786078e11b0819554efa11ddfa741b2b17eca9f` (`ci: add GitHub Actions validation workflow`). Frontend: success con Node 24, npm ci, lint y build. Backend: success con postgres:18 en runner Linux, unaccent, migraciones, seed y npm test; contenedor detenido correctamente. Esta evidencia resuelve la validación Linux pendiente de la prueba local y completa la tarea 3.1.

**Validación real por PR:** rama temporal `ci-qa-validation` desde main f786078; [PR #1](https://github.com/ChristianQuiroga/Showroom-Leather-Node-React/pull/1) hacia main, abierto en borrador y sin merge. Resultados consultados en GitHub Actions:

| Commit temporal | Ejecución pull_request | Backend | Frontend |
| --- | --- | --- | --- |
| a748939 — fallo backend | [35404612949](https://github.com/ChristianQuiroga/Showroom-Leather-Node-React/actions/runs/35404612949) | failure | success |
| 5138d5c — reversión backend | [35404739107](https://github.com/ChristianQuiroga/Showroom-Leather-Node-React/actions/runs/35404739107) | success | success |
| d4e6740 — fallo frontend | [35404753135](https://github.com/ChristianQuiroga/Showroom-Leather-Node-React/actions/runs/35404753135) | success | failure |
| f19a681 — reversión frontend | [35404840646](https://github.com/ChristianQuiroga/Showroom-Leather-Node-React/actions/runs/35404840646) | success | success |

Se inyectó `exit 1` temporalmente en el workflow después de npm test y, por separado, después del build. Ambas ejecuciones fallaron globalmente sin impedir el éxito del otro job. No se modificó código funcional; no se probaron fallos individuales de cada comando de preparación. Tras las reversiones, `git diff main HEAD` está vacío y el PR vuelve a tener ambos jobs verdes. Documentación pendiente preservada fuera de los commits temporales; main no recibió estos commits.

**QA final de infraestructura (3.4): aprobado el 2026-09-18.** Revisión directa de jobs/steps de las cinco ejecuciones, logs backend de todas ellas y logs frontend del fallo y recuperación final. Confirmados 61/61 tests backend, fallos por exit 1 posteriores a tests/build exitosos, independencia de jobs y recuperación. Los logs muestran eliminación de cada contenedor PostgreSQL y su red, incluso ante fallo. Workflow sin secretos reales de aplicación ni .env real; usa valores ficticios y el token automático de Actions con Contents: read y Metadata: read.

Cloudinary: los recorridos de tests revisados usan mock de upload y delete con public_id NULL, evitando llamadas reales al proveedor. Conclusión basada en código y ejecución, sin captura de tráfico ni bloqueo global de red; no se afirma una auditoría de toda la red del runner.

Sin cambios funcionales, de dependencias, lockfiles, E2E ni sdd-check.ps1. Los cuatro commits temporales solo tocaron el workflow y se revirtieron; main local y remoto consultado siguen en f786078. `git diff main HEAD` vacío. OpenSpec strict y git diff --check aprobados. Detalle de la revisión registrado en tasks.md.

**Cierre funcional — 2026-09-18:** el developer confirmó Jira Done/Listo, actualizado manualmente por él; 4.2 completada con esa confirmación externa. Total: 12/12 tareas completas. CI validado por push y pull_request, fallos controlados backend/frontend comprobados y revertidos, QA de infraestructura aprobado. Change listo para archive una vez registrada mediante commit autorizado la evidencia documental pendiente, conforme al workflow del proyecto. El PR y la rama se conservan para revisión. Esta actualización no realiza commit, push, merge, cierre de PR, eliminación de rama, archive ni modificación externa de Jira.

## Checklist de regresión y ubicación de servicios HTTP — 2026-12-31

**Estado:** tareas OpenSpec 1.3 y 3.3 implementadas; validación automatizada aprobada. No se cambió el comportamiento ni se ejecutó una nueva ronda de Computer Use en esta sesión.

- Se creó `docs/sdd/REGRESSION-CHECKLIST.md` con catálogo, filtros/paginación, detalle/galería, favoritos/comparación, WhatsApp sin envío, autenticación/autorización, administración, errores/fallback, responsive, hover/focus/disabled, referencias visuales verificables, comandos y registro PASS/FAIL/BLOCKED. Se aclara que las nueve aprobaciones visuales del propietario no tienen capturas versionadas; no se inventó evidencia. La URL rota sí cuenta con verificación específica en 2.8 registrada arriba.
- Servicios reorganizados: producto e imágenes en `frontend/src/features/products/services/`; auth en `features/admin/auth/services/`; contacto en `features/contact/services/`; categorías en `shared/services/` por consumo desde catálogo y administración; único transporte en `shared/api/apiClient.js`. `features/products/index.js` expone las funciones consumidas por otras features. Se retiró el directorio global vacío `frontend/src/services/`.
- Revisión estática: no quedan referencias al árbol anterior. Los únicos cambios internos de servicios son rutas de importación a `apiClient`; endpoints, métodos, headers/tokens, payloads, fallback messages y errores se mantuvieron. Las features administrativas/catálogo/favoritos consumen el índice público para APIs de producto; el detalle usa servicios internos del mismo feature. No se añadieron dependencias ni se modificaron backend, API o base de datos.
- Validación final: backend **5 suites / 72 tests** aprobados; ESLint aprobado; build Vite aprobado (57 módulos); OpenSpec strict **7/7** aprobado; `git diff --check` pasó tras quitar un espacio en blanco final del design. Git reporta avisos de normalización LF/CRLF, sin errores de whitespace en la validación final.
- QA manual adicional: no se repitió Computer Use; el movimiento no cambia lógica HTTP y build/import resolution pasó. Para una comprobación final opcional, usar el checklist en modo no destructivo: cargar catálogo y detalle/galería, consultar favoritos y abrir panel autenticado sin mutaciones. No se requieren altas, bajas ni cambios de Cloudinary.
- Current State: rama `refactor/showroom-architecture`. Se preservó el untracked `showroom-documentacion.tar.gz`; no se realizó commit, push, merge ni archive. El change queda con sus tareas 1.3 y 3.3 completadas y las validaciones de cierre automatizadas satisfactorias; no fue archivado.

## Validación final y aprobación del cierre — 2026-12-31

**Estado:** el propietario aprueba el cierre de `refactor-showroom-architecture` dentro del alcance acordado; CSS Modules queda postergado. Todas las tareas están completas y la verificación automatizada final pasó.

- QA manual adicional: el propietario confirma **ocho pruebas satisfactorias del Smoke Test de servicios HTTP**. Se registra como evidencia informada por el propietario; no se atribuye una ejecución nueva del agente ni se inventa el desglose de casos.
- Suite backend en el entorno aislado configurado por `backend/.env.test`: **5 suites y 72 tests aprobados**. El runner confirmó sus guardas de `showroom_test`/`showroom_test_user` y marcadores Cloudinary de testing; no se imprimieron valores secretos. ESLint aprobado; build Vite aprobado (57 módulos); OpenSpec strict **8/8** aprobado tras normalizar la spec consolidada a `## Requirements`; `git diff --check` aprobado. La primera validación estricta posterior a la copia de la delta detectó el encabezado delta en la spec principal; se corrigió antes de continuar y la validación repetida aprobó.
- OpenSpec: todos los checkboxes de `tasks.md` están completos. La spec nueva `showroom-architecture` se consolidó en `openspec/specs/`; el cambio aún permanece activo hasta su archive autorizado.
- Current State tras `git fetch origin`: rama `refactor/showroom-architecture`, inicialmente cinco commits ahead y cero behind de `origin/main`; todavía sin rama/upstream remoto de feature. No se tocaron base de desarrollo ni Cloudinary, ni se añadieron dependencias. `.env.test` y `frontend/.env` siguen ignorados y fuera del diff; `showroom-documentacion.tar.gz` sigue untracked y preservado.
- Pendiente de esta secuencia autorizada: crear el commit funcional, archivar el change y consolidar ese resultado en un commit documental separado; después publicar la rama con upstream y consultar Actions. CSS Modules, Mobile First, UI/UX y React Icons continúan fuera del alcance de esta refactorización.

## Commit funcional y archive OpenSpec — 2026-12-31

- Commit funcional autorizado: `9179637` (`refactor: finalize showroom architecture restructuring`). Contiene la refactorización, checklist, evidencia de QA y todas las tareas completadas. La spec consolidada se mantiene en su commit documental separado.
- La spec `showroom-architecture` se sincronizó a `openspec/specs/showroom-architecture/spec.md`, normalizando el encabezado principal a `## Requirements`; la validación estricta posterior pasó con **8/8 specs**.
- Se archivó el change completo en `openspec/changes/archive/2026-12-31-refactor-showroom-architecture/`. CSS Modules sigue postergado explícitamente; no es una tarea incompleta de este change.
- No se incluyeron `.env.test`, `frontend/.env` ni `showroom-documentacion.tar.gz`. El tarball permanece local y sin seguimiento.
