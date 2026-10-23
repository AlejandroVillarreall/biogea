# Fotos del sitio: dónde van y cómo cambiarlas

Astro convierte solas las fotos a WebP y las reduce al compilar, así que puedes subirlas tal cual salen del celular (JPG, PNG o WebP). Usa nombres **sin espacios ni acentos**.

Los originales que mandaste siguen en `imagenes/`; esa carpeta es solo de respaldo y el sitio no la usa.

## Fotos de las colectas (galería automática)

Cada colecta tiene su carpeta en **`src/assets/images/colectas/<nombre-de-la-colecta>/`**. El nombre de la carpeta es el mismo que el del archivo de la colecta en `src/data/post/` (sin el `.md`).

**Para agregar fotos a una colecta, cópialas a su carpeta y listo:** aparecen solas en la galería de esa colecta, la portada primero y las demás en orden por nombre de archivo. No hay que tocar código.

| Colecta                                             | Carpeta                                       |
| --------------------------------------------------- | --------------------------------------------- |
| Tardes de Ayuda no. 6                               | `colectas/tardes-de-ayuda-6/`                 |
| Una tarde de juegos en Casa Cuna                    | `colectas/casa-cuna-tarde-de-juegos/`         |
| Colecta de útiles escolares, ¡entregada!            | `colectas/utiles-ejercito-de-salvacion/`      |
| Dog Day y 6.º aniversario de Fundación Balto y Togo | `colectas/dog-day-aniversario-balto-y-togo/`  |
| Comida y ropa en la plazuela Álvaro Obregón         | `colectas/ropa-y-comida-plazuela-obregon/`    |
| Donativos entregados a En Acción Solo Por Amor      | `colectas/donativos-en-accion-solo-por-amor/` |
| Juguetes y ropa para el campo Los Ejotes            | `colectas/juguetes-y-ropa-campo-los-ejotes/`  |

**Portada:** es la foto que dice `image:` en el archivo de la colecta. Si una colecta no tiene `image:`, se usa la primera foto de su carpeta. Si la carpeta está vacía, la tarjeta muestra el ícono de la causa.

**Colecta nueva:** crea su archivo en `src/data/post/` (puedes copiar uno existente) y una carpeta con **el mismo nombre** en `src/assets/images/colectas/`. Los pasos completos van en el README en la fase 3.

## Equipo (página Nosotros)

Están en **`src/assets/images/biogea/equipo/`**.

- `directivos-paulina-jaime.webp`: foto de Paulina y Jaime.
- `voluntario-<nombre>.webp`: una tarjeta por voluntario. **Para agregar a alguien, copia su tarjeta con ese formato de nombre** (por ejemplo `voluntario-ana.webp`) y aparece sola en orden alfabético, con el nombre tomado del archivo. Los nombres con ñ o acento se escriben sin ellos en el archivo y se corrigen en `src/pages/about.astro` (como `tono` → Toño).

## Otras fotos del sitio

Están en **`src/assets/images/biogea/`**. Para cambiar una, pon la nueva **con el mismo nombre**.

| Archivo                                                                                                   | Dónde aparece                      |
| --------------------------------------------------------------------------------------------------------- | ---------------------------------- |
| `logo-bio-gea.png`                                                                                        | Encabezado y pie de página         |
| `hero-concierto-banda.jpg`                                                                                | Inicio, foto grande de arriba      |
| `voluntarios-equipo.webp`                                                                                 | Inicio, "Súmate en tres pasos"     |
| `colecta-casa-cuna.jpg`                                                                                   | Nosotros, foto de arriba           |
| `talento-cantante.jpg`, `talento-guitarrista-1.jpg`, `talento-guitarrista-2.jpg`, `talento-baterista.jpg` | Talento local (fase 3)             |
| `voluntarios-temporada-1.webp` … `-4.webp`                                                                | Voluntarios por temporada (fase 3) |
| `patrocinadores-1.jpg`, `patrocinadores-2.jpg`                                                            | Patrocinadores (fase 3)            |

## Fotos que faltan

- **Imagen para compartir** en WhatsApp e Instagram (1200 × 628 px). Va en `src/assets/images/default.png`.
- Fotos de cada voluntario por temporada **sin** el diseño de Instagram, si existen.

## Cómo deben verse las fotos

- Gente real en acción, color natural. Sin filtros de color sobre las caras.
- Fotos de menores: solo si la institución ya las publicó, y de preferencia sin caras reconocibles.
