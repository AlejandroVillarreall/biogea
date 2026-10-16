# Panel de administración (pendiente)

Idea para que el dueño de Bio Gea (o quien se designe) pueda **subir colectas y fotos desde el celular**, sin tocar código. Quedó pendiente el 16 de octubre de 2026.

## Opción 1: panel de administración (recomendada)

Una página como `biogea.pages.dev/admin` con un formulario:

```
Título:      [__________________]
Fecha:       [ 15/11/2026 ]
Causa:       [ Despensas      ▼]
Lugar:       [__________________]
Cifras:      [ + agregar ]
Portada:     [ Subir foto ]
Galería:     [ Subir fotos ]
Texto:       [__________________]
             [ Publicar ]
```

Se llena, se suben las fotos desde la galería del celular, se pulsa **Publicar** y en un par de minutos la colecta aparece en el sitio. Por dentro, el panel guarda el archivo en GitHub y Cloudflare Pages vuelve a publicar solo.

Herramientas gratuitas que lo hacen con proyectos como este:

- **Pages CMS** (pagescms.org): la más sencilla; se entra con una cuenta de GitHub.
- **Sveltia CMS** o **Decap CMS**: paneles que viven dentro del propio sitio. AstroWind ya trae Decap a medio configurar en `public/decapcms/` (la página `/decapcms`).

Al configurarlo, revisar en la documentación de la herramienta elegida cómo funciona el inicio de sesión en ese momento, porque cambia con el tiempo.

## Opción 2: directo en GitHub desde el celular

Sin instalar nada: desde github.com en el navegador del celular se crea el archivo `.md` de la colecta y se suben las fotos a su carpeta (pasos en el README, "Cómo agregar una nueva colecta"). Funciona, pero es más técnico y es fácil equivocarse.

## Lo que se necesita en cualquier caso

- Que cada persona que vaya a editar tenga **cuenta de GitHub** (gratis) y esté **invitada al repositorio**. Solo los invitados pueden subir cosas; nadie más, aunque encuentre la página del panel.
- Opcional: **transferir el repositorio a la fundación** para que sea suyo.

## Ajuste técnico al hacerlo

Hoy la galería de cada colecta sale automáticamente de su carpeta (`src/assets/images/colectas/<colecta>/`). Para el panel conviene que las fotos queden **listadas dentro del archivo de la colecta** (un campo `galeria:`), para subirlas, quitarlas o reordenarlas desde el mismo formulario. Hay que migrar las colectas existentes a ese formato.

## Decisión pendiente

¿Quién va a subir contenido: el desarrollador, el dueño de Bio Gea o los dos?
