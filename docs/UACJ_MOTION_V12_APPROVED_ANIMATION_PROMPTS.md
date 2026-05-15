# Prompts Internos Motion v12

Estos prompts traducen las animaciones aprobadas a instrucciones tecnicas exclusivas para UACJ Pro. Se usan como contrato de ejecucion antes de modificar CSS/JS.

## 1. Hero Portal Vivo UACJ

Construye la entrada de `index.html` como una secuencia institucional por capas: fondo universo, titulo, texto, chips y panel de acceso. La animacion debe reforzar que el portal estudiantil es el centro del sistema. En escritorio debe ser cinematografica y breve; en movil debe reducirse a aparicion limpia y legible. No debe crear otra barra superior ni ocultar el formulario si JS falla.

## 2. Boton Entrar como alumno magnetico

Convierte `Entrar como alumno` en un boton magnetico sutil solo en escritorio: atraccion ligera hacia el cursor, borde rojo/negro luminoso, glow controlado y microexpansion. En movil usa pulso suave sin seguimiento del dedo. Si la validacion falla o se vuelve con `pageshow`, el boton siempre regresa a su estado normal.

## 3. Flujo guiado con linea energetica

Conecta las tarjetas de ruta guiada y ayuda autenticada con una linea de energia que cuente el camino del alumno: inicio, login, inscripcion, pagos y avisos. Debe sentirse como orientacion, no como decoracion invasiva. En pantallas pequenas la linea se vuelve vertical/compacta.

## 4. Pulso de acceso estudiantil

Al enfocar matricula, correo o telefono, el panel de acceso debe emitir un pulso rojo-negro discreto. La intencion UX es indicar que ese formulario es la accion principal. El efecto no debe reducir contraste, no debe mover el layout y debe apagarse con `prefers-reduced-motion`.

## 5. Lectura de adeudos en vivo

Los chips `Cupos en vivo`, `Horarios compatibles` y `Adeudos visibles` deben alternar un brillo de validacion que sugiera revision academica y financiera antes de confirmar. En modo claro debe conservar contraste y no parecer error. No debe mostrar porcentajes falsos ni estados financieros incorrectos.

## 6. Transicion de confianza al panel

Cuando el alumno envia el formulario de acceso, el boton debe mostrar una linea de escaneo breve que comunique validacion segura antes de navegar. La transicion no puede bloquear el submit ni pasar de 520 ms antes de delegar a la logica existente. Si hay error, timeout o `runtime-recovered`, se limpia el estado visual.

