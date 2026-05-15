# Sugerencias futuras de animacion para Index

Fecha: 2026-05-14.

Estas propuestas no fueron implementadas en Fase 4.2; quedan como opciones para aprobar antes de tocar la pantalla inicial.

## 1. Pulso de acceso estudiantil
- Objetivo UX: reforzar que el inicio de sesion es el punto principal del portal.
- Descripcion visual: el panel de acceso emite un pulso sutil rojo-negro al enfocar matricula, correo o telefono.
- Archivos probables: `index.html`, `login.html`, `css/style.css`, `js/login.js`.
- Complejidad: baja.
- Riesgo de rendimiento: bajo.
- Criterio de aprobacion: el usuario identifica el formulario como accion principal sin que el efecto distraiga.

## 2. Ruta guiada miniatura
- Objetivo UX: anticipar el flujo de inscripcion antes de entrar al modulo.
- Descripcion visual: tres puntos conectados se iluminan en la tarjeta `Probar flujo guiado`.
- Archivos probables: `index.html`, `css/style.css`, `js/animation-orchestrator.js`.
- Complejidad: media.
- Riesgo de rendimiento: bajo.
- Criterio de aprobacion: la animacion debe verse completa en escritorio y celular.

## 3. Lectura de adeudos en vivo
- Objetivo UX: comunicar que pagos y bloqueos se revisan antes de confirmar.
- Descripcion visual: los chips `Cupos en vivo`, `Horarios compatibles` y `Adeudos visibles` alternan un brillo de validacion.
- Archivos probables: `index.html`, `css/style.css`.
- Complejidad: baja.
- Riesgo de rendimiento: bajo.
- Criterio de aprobacion: el brillo no reduce contraste en modo claro.

## 4. Busqueda como spotlight
- Objetivo UX: hacer evidente que el menu flotante contiene busqueda global.
- Descripcion visual: al abrir el menu rapido, un halo breve dirige la vista al boton `Buscar`.
- Archivos probables: `js/quick-menu.js`, `css/style.css`, `js/search.js`.
- Complejidad: media.
- Riesgo de rendimiento: bajo.
- Criterio de aprobacion: la animacion termina sola y no bloquea teclado.

## 5. Transicion de confianza al panel
- Objetivo UX: suavizar el salto desde index al panel del alumno despues de autenticar.
- Descripcion visual: el boton `Entrar como alumno` despliega una linea de escaneo que termina en la navegacion al panel.
- Archivos probables: `js/login.js`, `css/style.css`, `js/animation-orchestrator.js`.
- Complejidad: media.
- Riesgo de rendimiento: medio-bajo.
- Criterio de aprobacion: si la validacion falla, el boton vuelve siempre a su estado normal.
