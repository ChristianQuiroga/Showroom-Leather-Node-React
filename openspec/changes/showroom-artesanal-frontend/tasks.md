## Preparación y trazabilidad

- [x] Preservar el trabajo local y trabajar en `feature/showroom-artesanal-ui`, separada de `main`.
- [x] Integrar Artesanal en React sin sustituir los servicios.
- [ ] Confirmar en la revisión del change que OpenSpec, SDD-PROGRESS y referencias Git/GitHub cubren su trazabilidad; Jira no es requisito activo. Mantener pendiente hasta verificación documentada.
- [ ] Revisar y aprobar formalmente esta especificación reconstruida. La implementación precedió su incorporación; no se registra aprobación retroactiva.

## Público

- [x] Portada, cabecera, pie y variables visuales.
- [x] Filtros, búsqueda, seis productos por página y estados error/vacío conectados a la API.
- [x] Foto y enlace para detalle, galería y consulta por WhatsApp.
- [x] Favoritos locales y comparación de dos o tres prendas.
- [x] Contacto general mediante `/api/contact`.

## Administración

- [x] Acceso por `#admin`, sin botón público; panel separado con gestión inicial y sección activa.
- [x] Mantener gestión, JWT y permisos.
- [x] Limitar intentos fallidos por cuenta e IP con 429 y `Retry-After`.
- [x] Alinear el formulario de productos con el contrato backend e indicar, validar y explicar los campos requeridos.

## Verificación y cierre

- [x] Lint y build frontend; prueba focalizada de rate limit; QA manual informada por el developer para filtros, WhatsApp, navegación, presentación y tarjetas.
- [x] Suite completa backend en entorno con `DATABASE_URL` y QA manual integral de esta rama, incluidos favoritos/comparación y gestión (suite backend aprobada; QA público previo y QA administrativo pendiente confirmado satisfactorio por el propietario el 2026-12-15).
- [ ] Revisar diff y contrato; registrar en SDD-PROGRESS las evidencias de revisión y QA, mantener las tareas OpenSpec coherentes y asociar la referencia Git/commit cuando esté disponible. Preservar las menciones Jira existentes como contexto histórico.
- [ ] Archivar OpenSpec y sincronizar specs únicamente tras revisión y cierre.
