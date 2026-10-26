# Panel de administración (Pages CMS)

Con **Pages CMS** se puede manejar el sitio **desde el celular**, sin tocar código: colectas, próxima colecta, cifras, contacto, patrocinadores y voluntarios. Se llena un formulario, se suben las fotos desde la galería del teléfono y al guardar la colecta aparece en el sitio en un par de minutos (Pages CMS guarda el cambio en GitHub y Cloudflare Pages vuelve a publicar solo).

- Dirección del panel: **https://app.pagescms.org**
- Configuración: `.pages.yml` en la raíz del repositorio.

## Configurarlo (una sola vez, el desarrollador)

1. Entra a https://app.pagescms.org y pulsa **Sign in with GitHub**.
2. Instala la **GitHub App** de Pages CMS en la cuenta dueña del repositorio y dale acceso al repositorio `biogea`.
3. Abre el repositorio `biogea` (rama `main`). Debe aparecer la sección **Colectas**.

## Quién puede subir contenido

- **El desarrollador:** entra con su cuenta de GitHub.
- **Bio Gea:** se le invita como **colaborador por correo** desde Pages CMS (por ejemplo, a biogea.oficial@gmail.com). **No necesita cuenta de GitHub.** Los colaboradores pueden crear y editar colectas y fotos, pero no pueden cambiar la configuración del panel ni invitar a otras personas.

Nadie más puede publicar, aunque encuentre la página del panel.

## Agregar una colecta

1. En **Colectas**, pulsa **Add an entry** (agregar).
2. Llena los campos. Los obligatorios son Título, Fecha y Causa.
   - **Causa:** se elige de la lista; es la que se usa para filtrar en /colectas.
   - **Cifras:** un resultado por renglón (ej. "100 tamales").
   - **Portada:** la foto principal. **Galería:** todas las fotos, en el orden en que se quieren mostrar (la portada puede estar también aquí; siempre sale primero).
   - **Descripción de la portada:** qué se ve en la foto, en una frase.
   - **Borrador:** si está marcado, la colecta no se publica todavía.
3. Pulsa **Save** (guardar). En unos minutos aparece en biogea.pages.dev.

Para corregir una colecta se abre, se cambia y se guarda igual.

**Fotos:** se guardan en `src/assets/images/colectas/`. Conviene crear una carpeta por colecta en el selector de fotos, aunque no es obligatorio. Las fotos se optimizan solas al publicar; se pueden subir tal cual salen del celular.

## Las demás secciones del panel

- **Próxima colecta:** el bloque naranja del inicio. Se llena nombre, fecha, lugar y lo que se necesita; cada artículo se puede marcar como "ya está cubierto". Cuando no haya colecta anunciada, se desmarca **Mostrar en la página de inicio** y el bloque desaparece.
- **Cifras de impacto:** los números de "Lo que hemos logrado juntos" (Inicio y Nosotros). Se ven mejor 4.
- **Contacto:** correo, Instagram, Facebook, números de WhatsApp (el primero es el de los botones) y la clave del formulario de Web3Forms.
- **Patrocinadores:** nombre, logo (de preferencia cuadrado) e Instagram opcional. Salen en Nosotros en el orden de la lista.
- **Voluntarios:** nombre y foto vertical. Salen en Nosotros en orden alfabético.

Los textos largos de las páginas (historia, cómo ayudar, aviso de privacidad) siguen en el código, porque casi nunca cambian.

## Cómo funciona la galería por dentro

Cada colecta lista sus fotos en el campo `galeria:` de su archivo `.md` (`src/data/post/<colecta>.md`), en el orden en que se muestran. Si una colecta no tiene ese campo, se usan todas las fotos de su carpeta `src/assets/images/colectas/<colecta>/`, ordenadas por nombre de archivo. Si una foto de la lista se borra del repositorio, se omite (la publicación no falla).

## Ajustes pendientes

- Si se agrega una causa nueva, hay que sumarla en dos lugares: la lista `values` de `category` en `.pages.yml` y `CAUSAS` en `src/utils/colectas.ts` (ícono y color).
- Opcional: transferir el repositorio a la fundación para que sea suyo.
