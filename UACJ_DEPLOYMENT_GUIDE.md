# UACJ Smart Campus - Guia de despliegue

## Demo local

```powershell
cd C:\Proyectos_IA\workspaces\Active\uacj-pro
python -m http.server 4173
```

Abrir `http://127.0.0.1:4173/index.html`.

## GitHub Pages

1. Subir el contenido de esta carpeta a un repositorio.
2. Verificar que `index.html` quede en la raiz del repositorio.
3. En GitHub, abrir Settings > Pages.
4. Seleccionar rama principal y carpeta root.
5. Publicar y abrir la URL generada.

## Netlify

1. Crear un sitio nuevo desde carpeta o repositorio.
2. Build command: dejar vacio.
3. Publish directory: raiz del proyecto.
4. Deploy.

## Notas

El sitio es estatico. Lucide y las imagenes remotas dependen de internet; para exposicion offline conviene descargar iconos/imagenes equivalentes.
