# Bio Gea Asociación Civil · sitio web

Sitio de [Bio Gea Asociación Civil](https://instagram.com/biogeaac), asociación de Culiacán, Sinaloa, que desde 2013 trabaja por la paz con colectas con causa, divulgación científica y talento local.

Hecho con [Astro](https://astro.build) y [Tailwind CSS](https://tailwindcss.com) sobre la plantilla [AstroWind](https://github.com/arthelokyo/astrowind) (licencia MIT, ver `LICENSE.md`). Es 100 % estático: no tiene base de datos, tienda ni pagos.

| Página                                              | Archivo                                   |
| --------------------------------------------------- | ----------------------------------------- |
| Inicio                                              | `src/pages/index.astro`                   |
| Colectas (listado, filtro por causa y cada colecta) | `src/pages/[...blog]/` + `src/data/post/` |
| Cómo ayudar                                         | `src/pages/como-ayudar.astro`             |
| Nosotros                                            | `src/pages/about.astro`                   |
| Contacto                                            | `src/pages/contact.astro`                 |
| Aviso de privacidad                                 | `src/pages/privacy.md`                    |

Más documentación en `docs/`: sistema de diseño (`design-system.md`), fotos (`fotos.md`), plantilla para mandar colectas (`plantilla-colecta.md`) y panel de administración (`panel-administracion.md`).

## Para trabajar en tu computadora

Necesitas [Node.js](https://nodejs.org) 22 o más reciente.

```bash
npm install        # solo la primera vez
npm run dev        # abre el sitio en http://localhost:4321 y se actualiza solo al guardar
npm run build      # genera el sitio final en la carpeta dist/
npm run preview    # muestra lo que quedó en dist/
```

---

## a) Cómo agregar una nueva colecta en 5 pasos

**La forma fácil es el panel de Pages CMS** (https://app.pagescms.org): un formulario que funciona desde el celular. Cómo configurarlo y usarlo: `docs/panel-administracion.md`.

A mano, sin panel, no hace falta saber programar: solo vas a copiar fotos y escribir un archivo de texto.

**1. Elige un nombre corto** para la colecta, en minúsculas, sin espacios ni acentos, con guiones. Por ejemplo: `despensas-colonia-centro`. Ese nombre será su dirección: `biogea.pages.dev/colectas/despensas-colonia-centro`.

**2. Crea la carpeta de fotos** con ese mismo nombre dentro de `src/assets/images/colectas/` y copia ahí todas las fotos de la colecta (JPG, PNG o WebP, tal cual salen del celular). Todas aparecen solas en la galería.

**3. Copia una colecta existente** de `src/data/post/` (por ejemplo `tardes-de-ayuda-6.md`) y renómbrala con el mismo nombre del paso 1: `despensas-colonia-centro.md`.

**4. Cambia los datos de arriba** (entre las dos líneas `---`) y el texto de abajo:

```yaml
---
title: Despensas para la colonia Centro # título que se ve en la tarjeta
publishDate: 2026-11-15 # fecha: año-mes-día
category: Despensas # causa (es la que se usa para filtrar)
lugar: Colonia Centro, Culiacán
cifras: # solo datos reales; si no hay, borra estas líneas
  - 80 despensas
  - 80 familias
excerpt: Frase corta que resume la colecta.
image: ~/assets/images/colectas/despensas-colonia-centro/foto1.jpg # portada
imageAlt: Qué se ve en la foto, para personas con lector de pantalla
imagePosition: center # opcional: top, bottom o center 30%
galeria: # fotos de la galería, en orden
  - ~/assets/images/colectas/despensas-colonia-centro/foto1.jpg
  - ~/assets/images/colectas/despensas-colonia-centro/foto2.jpg
---
Aquí va el texto de la colecta. Para poner algo en **negritas**, enciérralo entre dos asteriscos.
```

Si borras las líneas de `galeria:`, la galería muestra todas las fotos de la carpeta, ordenadas por nombre.

Causas que ya tienen ícono y color: Despensas, Útiles escolares, Comidas en hospitales, Comida y ropa, Ropa, Animales, Tercera edad, Juguetes, Niñas y niños, Emergencia, Talento local y Divulgación.

**5. Revisa y publica.** Corre `npm run dev` para verla, y cuando esté bien sube los cambios a GitHub. Si el sitio está conectado a Cloudflare Pages (siguiente sección), se publica solo en un par de minutos.

> Para agregar fotos a una colecta que ya existe, cópialas a su carpeta (paso 2) y agrégalas a su lista `galeria:`. Para cambiar el bloque "Próxima colecta" del inicio, edita `src/data/proxima-colecta.ts`.

---

## b) Cómo publicar en Cloudflare Pages

Es gratis y el sitio queda en `https://biogea.pages.dev`.

1. Sube el proyecto a GitHub (ya está en `github.com/AlejandroVillarreall/biogea`).
2. Entra a [dash.cloudflare.com](https://dash.cloudflare.com) → **Workers & Pages** → **Create** → pestaña **Pages** → **Connect to Git**, y elige el repositorio `biogea`.
3. Configura así:

   | Campo                  | Valor           |
   | ---------------------- | --------------- |
   | Project name           | `biogea`        |
   | Production branch      | `main`          |
   | Framework preset       | `Astro`         |
   | Build command          | `npm run build` |
   | Build output directory | `dist`          |

   La versión de Node la toma del archivo `.nvmrc` (22). Si el build falla por la versión, agrega la variable de entorno `NODE_VERSION` = `22`.

4. Pulsa **Save and Deploy**. Desde entonces, cada cambio que subas a `main` se publica solo.

**Antes de entregarlo a la fundación:** cambia la clave del formulario (`WEB3FORMS_ACCESS_KEY` en `src/navigation.ts`) por una generada en [web3forms.com](https://web3forms.com) con `biogea.oficial@gmail.com`, para que los mensajes les lleguen a ellos.

---

## c) Cómo conectar un dominio propio en el futuro

1. Compra el dominio (por ejemplo `biogea.org.mx`) en cualquier registrador, o directo en Cloudflare (**Domain Registration**).
2. En Cloudflare, abre el proyecto `biogea` → **Custom domains** → **Set up a custom domain** y escribe el dominio.
3. Si el dominio está en Cloudflare, los registros DNS se crean solos. Si está en otro registrador, Cloudflare te dice qué registro `CNAME` agregar (apuntando a `biogea.pages.dev`) o te pide cambiar los nameservers del dominio a los de Cloudflare.
4. Espera a que el estado diga **Active**. El certificado HTTPS se genera solo.
5. Cambia `site:` en `src/config.yaml` por el dominio nuevo (por ejemplo `'https://biogea.org.mx'`) y sube el cambio. Así el mapa del sitio y las vistas previas en redes usan la dirección correcta.

---

## Datos que faltan por llenar

Busca `[` en el proyecto para encontrarlos todos. Los principales:

| Dato                                                       | Dónde se cambia                                                       |
| ---------------------------------------------------------- | --------------------------------------------------------------------- |
| Números de WhatsApp (el primero es el principal)           | `CONTACT.whatsapp` en `src/navigation.ts`                             |
| Dirección o zona                                           | `CONTACT.location` en `src/navigation.ts` y en `src/pages/privacy.md` |
| Clave de Web3Forms                                         | `WEB3FORMS_ACCESS_KEY` en `src/navigation.ts`                         |
| Próxima colecta (nombre, fecha, lugar, lo que se necesita) | `src/data/proxima-colecta.ts`                                         |
| Cifras de impacto (hoy salen de las colectas publicadas)   | `src/data/impacto.ts`                                                 |
| Centro de acopio permanente                                | `CONTACT.location` en `src/navigation.ts` (página Cómo ayudar)        |
