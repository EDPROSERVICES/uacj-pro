# UACJ Smart Campus - Arquitectura tecnica

## Stack

- HTML estatico
- CSS modular
- JavaScript vanilla
- `localStorage` como persistencia local
- Fake backend en `js/fake-backend.js`

## Estado local

`CampusStore` vive en `js/fake-backend.js` para mantener compatibilidad con las paginas existentes. Usa el namespace `uacj-smart-campus-state-v2`.

Persiste:

- Sesion simulada
- Preferencias visuales
- Inscripcion
- Pagos y recibos
- Notificaciones
- Datos academicos base

## API simulada

`CampusAPI` expone login, logout, estado academico, materias, plan recomendado, validacion de inscripcion, pagos, recibos, notificaciones, metricas admin y reset demo.

## Preparacion para backend real

La UI consume metodos de `CampusAPI`. En una evolucion real, esos metodos pueden delegar a endpoints sin rehacer las paginas.
