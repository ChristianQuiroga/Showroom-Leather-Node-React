## Why

La aplicación ya ofrece el catálogo artesanal y su administración aprobados, pero `App.jsx` concentra navegación, carga de datos, sesión y composición de flujos, mientras los estilos y módulos frontend están organizados principalmente por tipo de archivo. El cambio propone dividir esas responsabilidades de forma incremental para facilitar evolución y pruebas sin alterar contratos ni comportamiento visible.

## What Changes

- Establecer límites Feature-Based para el frontend y reducir `App.jsx` a composición de la aplicación, navegación y layouts.
- Separar estado y efectos por caso de uso mediante custom hooks; mantener los servicios HTTP y validaciones junto a sus dominios y reutilizar un cliente HTTP común.
- Definir responsabilidades para layouts público y administrativo, componentes compartidos, utilidades y estilos globales y específicos.
- Mantener JavaScript, la API y el diseño artesanal; no agregar dependencias en esta etapa.
- Revisar el backend por capas y documentar infracciones concretas de separación o inversión de dependencias antes de proponer cambios puntuales. Mantener sus capas y contratos actuales.
- Ejecutar la refactorización por etapas con verificaciones de regresión; preservar las 72 pruebas de backend aprobadas.

## Non-goals

- Cambiar funcionalidades, contenido, diseño, navegación percibida, contratos HTTP, autorización o reglas de negocio.
- Incorporar React Router u otras dependencias, cambiar el mecanismo actual de URL Hash o migrar todos los estilos de una vez.
- Introducir Redux, contenedores de dependencias, arquitectura hexagonal completa, TypeScript, migraciones de base de datos o cambios en Cloudinary.
- Refactorizar el backend por simetría con el frontend o realizar limpiezas sin un hallazgo demostrado.

## Capabilities

### New Capabilities

- `showroom-architecture`: límites de módulos, dirección de dependencias y garantías de comportamiento para la evolución arquitectónica del showroom.

### Modified Capabilities

Ninguna. Las capacidades funcionales existentes se preservan y se usan como contrato de regresión.

## Impact

El trabajo futuro afectará `frontend/src/App.jsx`, componentes y servicios frontend, `App.css` e `index.css`, además de pruebas y estilos relacionados. El backend (`routes`, `controllers`, `services`, `repositories`, configuración e integraciones) queda inicialmente en su arquitectura por capas; cualquier cambio dependerá del resultado documentado de la revisión. No se prevén cambios de API, PostgreSQL, Cloudinary ni dependencias. Referencia de partida: rama `refactor/showroom-architecture`, basada en `main` en `494c770`.
