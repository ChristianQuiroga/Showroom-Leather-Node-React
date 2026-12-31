## Purpose

Establecer límites de módulos y dependencias para que el showroom pueda evolucionar por funcionalidades sin alterar sus flujos públicos, administrativos ni contratos vigentes.

## ADDED Requirements

### Requirement: Composición frontend separada de los casos de uso

La interfaz SHALL organizar componentes, estado de interfaz, hooks, validaciones y acceso a servicios por funcionalidades cohesivas. El punto de composición SHALL coordinar funcionalidades y layouts, y MUST NOT concentrar cargas de dominio, persistencia local, reglas de formulario y navegación específica en un único componente.

#### Scenario: Inspeccionar el punto de composición
- **WHEN** se completa la separación de responsabilidades de la aplicación
- **THEN** el punto de composición conecta navegación y layouts con las funcionalidades, y cada flujo posee su estado y efectos en su módulo de funcionalidad

#### Scenario: Agregar un módulo de una funcionalidad
- **WHEN** una funcionalidad de catálogo, favoritos o administración se cambia de forma aislada
- **THEN** puede reutilizar componentes compartidos y sus contratos públicos sin importar implementaciones internas de otra funcionalidad

### Requirement: Dirección explícita de dependencias frontend

Los módulos de funcionalidad SHALL depender de componentes, utilidades y transporte HTTP compartidos mediante interfaces públicas. Los módulos compartidos MUST NOT depender de funcionalidades; una funcionalidad MUST NOT importar el punto de composición ni archivos internos de otra funcionalidad. Los servicios de dominio SHALL usar el cliente HTTP común para conservar una única política de transporte y autenticación.

#### Scenario: Revisar el grafo de imports
- **WHEN** se revisan los imports después de cada etapa de refactorización
- **THEN** las dependencias siguen la dirección aplicación a funcionalidades a elementos compartidos, sin ciclos ni acceso a internals de otra funcionalidad

#### Scenario: Enviar una solicitud HTTP
- **WHEN** una funcionalidad consulta o modifica datos de la API
- **THEN** usa los servicios de su dominio y el cliente HTTP compartido, sin duplicar configuración base, tratamiento de errores o transporte

### Requirement: Estilos y navegación compatibles con la interfaz aprobada

Los estilos globales SHALL limitarse a resets, tipografía, tokens y reglas compartidas. Durante este change, los estilos de componentes existentes MAY permanecer en `App.css` para preservar el diseño aprobado. La migración a CSS Modules está postergada a un change OpenSpec independiente de Mobile First y UI/UX. La aplicación MUST conservar las URLs Hash y anclas vigentes, el historial observable y el diseño artesanal aprobado; SHALL mantener JavaScript y MUST NOT requerir dependencias nuevas para la organización de estilos.

#### Scenario: Navegar por anclas y administración
- **WHEN** una persona abre `#admin`, navega a `#coleccion` o `#contacto`, vuelve desde el detalle o cierra sesión
- **THEN** se conservan los destinos, el acceso y los retornos que ofrece la navegación vigente

#### Scenario: Mantener los estilos existentes durante el change
- **WHEN** un componente o funcionalidad conserva reglas en App.css tras el rollback de CSS Modules
- **THEN** se mantienen tokens, selectores y responsive aprobados; la extracción modular queda fuera del alcance activo

### Requirement: Capas de backend preservadas y evaluadas

El backend SHALL conservar las responsabilidades de rutas, controladores HTTP, servicios de aplicación y repositorios de persistencia. Los servicios MUST NOT manejar objetos HTTP ni ejecutar SQL directamente; los repositorios SHALL mantener el acceso SQL. Cualquier ajuste de inversión de dependencias MUST responder a un acoplamiento concreto identificado, conservar los contratos y quedar cubierto por las pruebas existentes.

#### Scenario: Seguir un flujo del backend
- **WHEN** se revisa o modifica un caso de uso del backend
- **THEN** la entrada HTTP pasa por ruta y controlador hacia el servicio, y la persistencia permanece encapsulada en repositorios

#### Scenario: Evaluar una dependencia concreta
- **WHEN** la revisión detecta que un servicio depende directamente de configuración o de una integración concreta
- **THEN** el cambio documenta el impacto y solo introduce un límite de dependencia mínimo si mejora una necesidad demostrable de prueba o sustitución, sin un contenedor general ni una reescritura de capas

### Requirement: Refactorización sin cambios de comportamiento

La refactorización MUST preservar las capacidades funcionales aprobadas de catálogo, filtros, paginación, detalle y galería, favoritos y comparación, contacto por WhatsApp, autenticación y administración de productos, categorías e imágenes. MUST conservar contratos HTTP, permisos, persistencia, integración Cloudinary y diseño responsive existentes.

#### Scenario: Comparar comportamiento antes y después
- **WHEN** se completa una etapa de refactorización
- **THEN** sus verificaciones aplicables confirman que no cambió la salida observable, las transiciones de navegación, los contratos de API ni los estados persistidos

#### Scenario: Ejecutar regresión del backend
- **WHEN** se valida una etapa integrada
- **THEN** la suite backend conserva sus 72 pruebas aprobadas y cualquier ajuste de backend mantiene los mismos contratos de API y base de datos
