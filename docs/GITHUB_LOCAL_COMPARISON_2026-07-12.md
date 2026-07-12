# Comparación GitHub vs. entorno local de UACJ Pro

Fecha: 2026-07-12

## Estado

READY_WITH_WARNINGS

## Resultado

- Repositorio remoto: `EDPROSERVICES/uacj-pro`.
- Rama remota predeterminada: `main`.
- Commit base verificado: `1a1ba3e922bbb2a6db96e165546f55fb7166bf55`.
- Baseline aislado: `C:\Proyectos_IA\workspaces\experiments\uacj-pro-github-main-20260712`.
- Checkout local comparado: `C:\Proyectos_IA\workspaces\Active\uacj-pro`.
- La rama local `main` y `origin/main` tienen divergencia `0 ahead / 0 behind`.

El baseline contiene el proyecto completo que actualmente existe en GitHub: 92 archivos rastreados. Es utilizable como prototipo frontend estático, pero todavía no ofrece un entorno profesional de desarrollo reproducible.

## Diferencias locales

El checkout activo contiene 22 archivos diferentes respecto de GitHub:

- 9 archivos rastreados modificados.
- 13 archivos no rastreados.
- 3,620 inserciones y 139 eliminaciones en archivos rastreados.
- 8.33 MB aproximados en archivos no rastreados, concentrados principalmente en copias de Three.js.

### Cambios de producto rastreados

- `css/components.css`: estilos para nuevas experiencias y estados.
- `js/app.js`: guía interactiva, notificaciones y estado de interfaz.
- `js/motion-controller.js`: control de animaciones y accesibilidad de movimiento.
- `js/motion-presets.js`: presets de animación.
- `js/payments.js`: pagos, recibos, progreso y persistencia local.
- `js/universe-background.js`: integración del fondo WebGL.
- `package.json` y `package-lock.json`: incorporación de Three.js.

### Cambios que no deben mezclarse automáticamente

- `.vscode/settings.json`: preferencias locales del editor.
- `GUION_VIDEO_EXPLICATIVO.txt`: documentación de exposición.
- `UACJ_PRO_CAPACIDADES_EXPOSICION.md`: documentación de capacidades.
- `js/universe-background.webgl-preview.js`: prototipo separado del código productivo.
- `js/vendor/three/`: diez builds vendorizados, de los cuales solo `three.module.js` muestra consumo actual.

No se detectaron señales de secretos en los cambios inspeccionados. La revisión no imprimió credenciales ni valores sensibles.

## Diagnóstico del repositorio remoto

Componentes correctos:

- Entradas HTML para landing, autenticación, paneles y módulos.
- CSS y JavaScript modularizados.
- Datos simulados, persistencia local y documentación técnica.
- Lockfile coherente con las dependencias declaradas.
- Referencias locales de HTML y CSS sin archivos rastreados faltantes.
- Archivos JavaScript del baseline con sintaxis válida.

Advertencias:

- `package.json` apunta a un `index.js` inexistente.
- El único script `test` falla deliberadamente y no valida el proyecto.
- No hay scripts `start`, `dev`, `build`, `lint` ni CI.
- No hay pruebas automatizadas, linter, formatter o bundler configurado.
- Las imágenes principales dependen de Unsplash y Lucide se carga desde CDN con versión no fijada.
- No existe un archivo `LICENSE`, aunque `package.json` declara licencia ISC.

## Estrategia recomendada de commits

No se debe ejecutar `git add .` sobre el checkout activo. Los cambios deben dividirse y validarse por dominio:

1. Pagos, recibos, notificaciones y estilos asociados.
2. Guía interactiva de `js/app.js`.
3. Controlador y presets de movimiento.
4. Fondo WebGL y una única estrategia para Three.js: dependencia npm o vendor documentado, no ambas sin justificación.
5. Documentos de exposición en un commit separado y sanitizado.

Antes de publicar código local se deben corregir las líneas vacías finales, normalizar LF/CRLF y validar pagos, navegación, reduced-motion, fallback sin WebGL y carga de Three.js.

## No tocado

- Cambios sin confirmar del checkout activo.
- Secretos, proveedores externos y canales externos.
- Rama remota `main`.
- Archivos vendor o documentación local.

## Siguiente acción

Trabajar desde el baseline aislado o crear una rama de producto basada en `origin/main`. Para integrar los cambios existentes, seleccionar explícitamente uno de los cinco alcances anteriores y ejecutar su validación antes del commit.
