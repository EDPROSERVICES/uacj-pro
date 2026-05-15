# UACJ Smart Campus

Prototipo frontend para mejorar el sistema de inscripciones de la UACJ.

## Objetivo

Reducir friccion durante el proceso de inscripcion mostrando cupos, horarios, adeudos, avisos y recomendaciones academicas en una sola experiencia.

## Incluye

- Landing de presentacion
- Acceso simulado para alumno y administracion
- Panel del alumno
- Panel de control escolar
- Modulo de inscripcion con NRC, cupos, modalidad, riesgo, bloqueos y recomendacion
- Materias, pagos, avisos, perfil, ajustes y analitica
- Backend simulado en JavaScript
- Persistencia local con `localStorage`
- Pago simulado con recibo
- Avisos leidos/no leidos persistentes
- Preferencias funcionales y restauracion de demo
- Flujo guiado de inscripcion con pasos IHC, validaciones y confirmacion
- Analisis del sistema con problema, solucion y soporte de la demo
- Paginas de calendario, soporte y mapa curricular
- Tema claro/oscuro, animaciones, particulas, efectos cinematicos y graficas canvas

## Stack

- HTML5
- CSS3 modular
- JavaScript vanilla
- Lucide icons por CDN

## Acceso rapido

1. Abre una terminal en esta carpeta:

```powershell
cd C:\Proyectos_IA\workspaces\Active\uacj-pro
```

2. Levanta un servidor estatico:

```powershell
python -m http.server 4173
```

Tambien puedes ejecutar:

```powershell
.\START_UACJ_PRO.ps1
```

3. Abre el sitio en:

```text
http://127.0.0.1:4173/index.html
```

## Ejecutar

Abrir `index.html` directamente o servir la carpeta con Live Server.

Comando recomendado desde esta carpeta si todavia no esta activo:

```powershell
python -m http.server 4173
```

Despues abrir:

```text
http://127.0.0.1:4173/index.html
```

## Acceso demo

- Alumno: `2026001`
- Correo alumno: `alumno@uacj.mx`
- Alumno: usar matricula demo o correo institucional `alumno@uacj.mx`
- Contrasena: cualquier valor demo

El acceso valida que el usuario parezca matricula o correo institucional `@uacj.mx`.

## Guion rapido de presentacion

1. Abrir `index.html` y explicar la propuesta de mejora para inscripciones UACJ.
2. Entrar por `login.html` como alumno.
3. Mostrar `dashboard-student.html` y el resumen academico.
4. Ir a `enrollment.html`, aplicar el plan sugerido y mostrar que detecta choques de horario.
5. Ir a `payments.html`, simular el pago pendiente y abrir el recibo.
6. Ir a `notifications.html`, filtrar avisos y marcar leidos.
7. Ir a `settings.html`, cambiar tema, desactivar animaciones o restaurar la demo.
8. Abrir `case-study-ihc.html` para explicar problema, solucion y principios de experiencia.
9. Entrar como alumno para mostrar el panel estudiantil y la demo de inscripcion.

## Nota offline

El prototipo usa Lucide y dos imagenes de Unsplash por CDN. Si no hay internet, la estructura funcional permanece, pero los iconos y fotografias externas pueden no cargar. Para una exposicion sin conexion conviene preparar assets locales equivalentes.

## Documentacion

- `UACJ_DEPLOYMENT_GUIDE.md`
- `UACJ_IHC_PRESENTATION_NOTES.md`
- `UACJ_TECHNICAL_ARCHITECTURE.md`
- `UACJ_VISUAL_SYSTEM.md`
