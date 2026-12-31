# Showroom Leather — checklist reutilizable de regresión

Usar este documento antes de cerrar cambios de frontend y guardar una copia de los resultados por ejecución. No registrar credenciales, tokens ni datos personales. En acciones externas, como WhatsApp, comprobar solo el destino; no enviar mensajes.

## Datos de la ejecución

| Campo | Valor |
| --- | --- |
| Fecha y responsable | |
| Rama / commit | |
| Entorno y URL | |
| Navegador / versión | |
| Viewport (ancho × alto) | |
| Build o revisión probada | |

## Catálogo público

- [ ] Abrir `/` y `/#coleccion`; verificar que el catálogo y sus tarjetas carguen.
- [ ] Verificar nombres, precios, estado vacío/error y carga de imágenes sin modificar registros.
- [ ] Abrir enlaces del encabezado y contacto y confirmar que conservan el hash esperado.

## Búsqueda, filtros y paginación

- [ ] Buscar por texto y limpiar la búsqueda.
- [ ] Aplicar cada filtro disponible y combinar filtros; comprobar que resultados y contador coincidan.
- [ ] Cambiar de página, comprobar límites y que una búsqueda/filtro reinicie la página según el comportamiento vigente.
- [ ] Abrir detalle y regresar; comprobar que búsqueda, filtros y página se conservan.

## Detalle y galería

- [ ] Abrir un producto desde el catálogo y comprobar sus datos.
- [ ] Seleccionar imágenes de la galería y verificar la imagen principal seleccionada.
- [ ] Probar un producto sin imagen y una URL deliberadamente rota solo en una sesión/DOM de prueba; verificar el fallback y recargar para restaurar la página.
- [ ] Comprobar carga y error de ficha/galería sin alterar productos ni recursos remotos.

## Favoritos y comparación

- [ ] Agregar y quitar un favorito; recargar y verificar persistencia existente en `localStorage`.
- [ ] Abrir favoritos, quitar un elemento y verificar estado vacío/carga/error.
- [ ] Seleccionar y quitar productos en comparación; verificar el límite y la presentación vigentes.

## WhatsApp

- [ ] Comprobar que el enlace use el número y texto del producto esperados y abra el destino configurado.
- [ ] No enviar el mensaje. Registrar únicamente URL/destino observado, sin datos personales.

## Autenticación y autorización

- [ ] Comprobar acceso al panel y restauración de sesión según el entorno de prueba.
- [ ] Verificar login válido e inválido solo con una cuenta de QA autorizada; nunca anotar credenciales.
- [ ] Verificar bloqueo temporal si forma parte del cambio y con cuenta descartable.
- [ ] Comprobar protección de rutas/secciones, roles, expiración y logout.
- [ ] No repetir intentos fallidos sobre la cuenta del administrador habitual.

## Administración

- [ ] Productos: alta/edición, campos obligatorios e inválidos, cambios detectados, publicación/despublicación y refresco del catálogo.
- [ ] Categorías: creación/edición, activación/desactivación y reactivación.
- [ ] Imágenes: validación de archivo, subida temporal aislada, selección principal y eliminación del recurso temporal.
- [ ] Usar registros con prefijo `QA-TEST` cuando se autoricen mutaciones; no editar ni borrar registros preexistentes.
- [ ] Limpiar solo registros y recursos creados para esta ejecución; documentar lo que las reglas de negocio impidan limpiar.

## Errores, imágenes y red

- [ ] Revisar errores de consola y peticiones HTTP fallidas; registrar método, ruta sin secretos y resultado.
- [ ] Verificar fallos de carga de imagen y fallback en tarjeta, detalle, galería, favoritos y comparación.
- [ ] Verificar mensajes de error, estados de carga/vacío y que no se produzcan solicitudes duplicadas inesperadas.

## Responsive e interacción visual

Ejecutar en desktop, tablet y mobile. Registrar dimensiones concretas y usar las mismas dimensiones en comparaciones posteriores.

- [ ] Desktop: catálogo, detalle/galería, panel y formularios sin desbordes ni desalineaciones.
- [ ] Tablet: navegación, grilla, imágenes y formularios legibles y utilizables.
- [ ] Mobile: navegación, tarjetas, detalle, controles y formularios sin scroll horizontal accidental.
- [ ] Hover, focus por teclado y disabled: estados visibles, contraste suficiente y controles no activables cuando corresponda.
- [ ] Comparar espaciado, colores, tipografía, proporciones y breakpoints con las referencias visuales listadas abajo.

## Referencias visuales verificables

- Baseline estable de clases y estilos: commit `c536f9e` (comparar JSX/CSS con `git show c536f9e:<ruta>`; no usarlo como evidencia de ejecución).
- Estilos vigentes: `frontend/src/App.css` (componentes y responsive) y `frontend/src/index.css` (tokens, reset y reglas globales).
- Imagen aprobada del hero: `frontend/public/assets/hero-artesanal.jpeg`.
- Evidencia de aprobación visual disponible: el propietario confirmó nueve comprobaciones satisfactorias posteriores al rollback de CSS Modules el 2026-12-31, registrada en `docs/sdd/SDD-PROGRESS.md`. No se encontró una captura de esas nueve comprobaciones versionada en el repositorio; adjuntar capturas nuevas a la evidencia de cada ejecución, con viewport y commit identificados.
- Para revisión de cambios de estilo, comparar el diff con `c536f9e` y registrar capturas antes/después. La referencia de código por sí sola no demuestra un resultado visual.

## Validación automatizada

Desde PowerShell, en las carpetas indicadas:

```powershell
Push-Location backend
npm.cmd test
Pop-Location

Push-Location frontend
npm.cmd run lint
npm.cmd run build
Pop-Location

openspec.cmd validate --all --strict
git diff --check
```

Registrar salida, conteo de pruebas y versión de Node/npm cuando sea relevante. No marcar como ejecutado un comando que no se corrió.

## Registro de resultados

Usar `PASS`, `FAIL` o `BLOCKED` para cada fila. `BLOCKED` requiere indicar el control o acceso pendiente. Adjuntar enlaces/rutas a evidencia sin credenciales.

| Área / caso | Resultado | Entorno, viewport o ruta | Evidencia verificable / defecto y pasos para reproducir | Seguimiento |
| --- | --- | --- | --- | --- |
| | | | | |
| | | | | |
| | | | | |

### Resumen de esta ejecución

- PASS:
- FAIL:
- BLOCKED:
- Defectos y severidad:
- Recursos temporales pendientes de limpieza:
- Persona que revisó y fecha:
