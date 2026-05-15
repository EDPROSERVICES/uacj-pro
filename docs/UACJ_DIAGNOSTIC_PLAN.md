# Plan de diagnostico UACJ Pro

## Objetivo
Detectar y corregir errores de estructura, navegacion, datos, responsive, animaciones y consistencia visual sin cambiar el framework ni instalar paquetes.

## Fases ejecutadas
1. Respaldo completo del proyecto antes de continuar cambios.
2. Validacion de sintaxis JavaScript con `node --check` en `js/*.js`.
3. Revision de referencias locales `href` y `src` en las paginas HTML.
4. Verificacion HTTP 200 de las paginas servidas en `http://127.0.0.1:4173`.
5. Revision semantica de textos residuales como `Abrir`, `Ir a`, `Accesos` y menu flotante.
6. Revision de FAQ por contexto para asegurar al menos cinco preguntas por modulo principal.
7. Revision de componentes candidatos a animacion: calendario, avisos, pagos, FAQ, titulos, menu flotante y vista celular.
8. Correccion de opacidades, persistencia del menu flotante, vista celular, calendario, pagos y ayudas contextuales.

## Hallazgos principales
- El respaldo inicial quedo en `C:\Proyectos_IA\archive\snapshots\uacj-pro\20260514_095923`.
- Los archivos JavaScript estaban sanos antes de la correccion funcional.
- No habia referencias locales rotas.
- Las paginas HTML respondian HTTP 200 en el servidor local.
- El FAQ necesitaba mas contenido por categoria.
- El calendario conservaba un panel de sincronizacion que ocupaba espacio visual innecesario.
- La pagina de avisos necesitaba un modulo visual mas vivo.
- Pagos no actualizaba visualmente el avance a 100% al liberar todos los pagos.
- El boton movil `Accesos` duplicaba funciones del menu flotante.
- El menu flotante necesitaba sesion inteligente: iniciar sesion si no hay sesion y cerrar sesion si existe.

## Reparaciones aplicadas
- Se elimino el launcher movil `Accesos` de la pantalla inicial.
- El menu flotante ahora muestra `Cerrar sesion` solo cuando existe una sesion activa.
- Calendario usa un radar academico compacto con fechas de pago, seleccion, cierre, entregas y dias inhabiles.
- Avisos incluye un modulo de pulso de prioridad.
- Pagos actualiza porcentaje, dona y animacion al llegar a 100%.
- FAQ fue ampliado a cinco preguntas minimas por categoria principal.
- FAQ dispara una animacion del signo `?` despues de dos segundos.
- Los titulos `h1` tienen doble capa: una base estatica al 15% y una capa animada con barrido y relampagos.
- Se ajustaron opacidades del modo claro, menu flotante y menu del alumno movil.
- Se reforzo que la vista celular inicie el contenido desde arriba y mantenga visible el menu flotante.

## Cierre final 2026-05-14 11:13
- Se creo un respaldo completo adicional para esta pasada en `C:\Proyectos_IA\archive\snapshots\uacj-pro\20260514_110017`.
- El boton flotante queda cargado de forma global, pero `js/quick-menu.js` omite su construccion cuando `data-page="home"`, por lo que no aparece en `index.html`.
- La posicion del boton flotante fue fijada con reglas reforzadas para vista celular, usando `position: fixed`, area segura y persistencia mediante `localStorage`.
- Se aplicaron y mejoraron las 10 animaciones aprobadas: menu flotante respirante, panel rapido, entrada del menu movil, titulos con barrido, barras metalicas, explosiones de calendario, pulso de avisos, pago completado, chispas FAQ y notificacion de inscripcion.
- Se agrego el documento `docs/UACJ_NEXT_ANIMATION_SUGGESTIONS.md` con 10 animaciones futuras sugeridas.
- `node --check` fue ejecutado sobre todos los archivos `js/*.js` y termino sin errores.
- Se verificaron 370 referencias locales `href` y `src`; no se encontraron rutas rotas.
- Se verificaron 14 paginas HTML en el servidor local `http://127.0.0.1:4173`; todas respondieron HTTP 200.
- Se revisaron textos residuales no deseados: `Accesos`, `Abrir`, `Ir a` y `ejecuta`; no quedaron coincidencias activas en el proyecto.
- Correccion final: se limpiaron etiquetas accesibles del componente `components/navbar/topbar.html`, se ajusto una respuesta de FAQ y se mantuvo el filtro tecnico de tooltips sin exponer esos prefijos en texto visible.
- Verificacion en navegador: `index.html` reporto 0 botones flotantes; `login.html` reporto 1 boton flotante, 1 panel rapido y 1 control de vista celular.
