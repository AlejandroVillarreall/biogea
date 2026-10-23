# Sistema de diseño · Bio Gea A.C.

> Fase 1. Generado con **ui-ux-pro-max**: base de accesibilidad, movimiento y patrones de conversión. La paleta y la tipografía se ajustaron a mano al logo, porque la recomendación automática era un azul corporativo genérico que no tenía relación con la marca.

## Dirección visual: "Tres hojas"

El logo son tres hojas (verde, azul y naranja) que abrazan a una persona con los brazos arriba. Esa es la idea central del sitio: **tres frentes de trabajo que rodean a la gente**.

| Hoja    | Color   | Línea de trabajo                                                                                                               |
| ------- | ------- | ------------------------------------------------------------------------------------------------------------------------------ |
| Verde   | Lima    | **Colectas con causa**: despensas, útiles escolares, cenas en hospitales, animales, ropa, tercera edad, juguetes y emergencias |
| Azul    | Cian    | **Divulgación**: ciencia, ambiente, tecnología y salud                                                                         |
| Naranja | Naranja | **Talento local**: arte y eventos                                                                                              |

Cada línea de trabajo tiene su color en todo el sitio (etiquetas, tarjetas, filtros). Así el visitante aprende el código sin que se lo expliquen.

**Personalidad:** cartel de barrio, no folleto institucional.

- **Títulos:** enormes, en negro tinta, apretados, con la fuerza del logotipo "BIO GEA".
- **Bloques:** colores planos y saturados del logo, sin degradados.
- **Fotos:** se recortan como "hojas" (una esquina muy redondeada y las otras casi rectas). Cada una lleva una etiqueta tipo sticker, ligeramente girada.
- **Fondo:** papel cálido, no blanco puro, para que el verde lima no se vea chillón.

**Lo que evitamos:** degradados morados, glassmorphism, hero centrado con foto de stock y dos botones grises, tarjetas idénticas con sombra difusa, emojis como íconos.

---

## 1. Paleta

Logo de referencia: `imagenes/biogea_sin_fondogpt.png`, colores verificados con muestreo de píxeles de `imagenes/Logobio.jpg`.

### Colores de marca (relleno: fondos, botones, bloques)

| Token          | HEX       | Uso                                                                    | Texto encima     | Contraste            |
| -------------- | --------- | ---------------------------------------------------------------------- | ---------------- | -------------------- |
| `--bg-lima`    | `#8DC63F` | Primario. Botón principal, bloques de colectas                         | Tinta `#14170F`  | **8.87 : 1** ✅ AA   |
| `--bg-cian`    | `#1BB1E0` | Secundario. Divulgación                                                | Tinta `#14170F`  | **7.26 : 1** ✅ AA   |
| `--bg-naranja` | `#F7941D` | Acento. Talento local, "Próxima colecta", destacados                   | Tinta `#14170F`  | **7.94 : 1** ✅ AA   |
| `--bg-azul`    | `#1A73BA` | Azul profundo del logo. Enlaces sobre fondo oscuro, detalles           | Blanco `#FFFFFF` | **4.99 : 1** ✅ AA   |
| `--bg-tinta`   | `#14170F` | Negro de la figura y del logotipo. Pie de página, bloques de contraste | Papel `#FBFAF4`  | **17.32 : 1** ✅ AAA |

> **Regla clave:** lima, cian y naranja **nunca** se usan como color de texto sobre fondo claro (contraste ~2 : 1). Para eso están las versiones oscuras de la siguiente tabla.

### Colores de texto (sobre fondo papel `#FBFAF4`)

| Token            | HEX       | Uso                                    | Contraste        |
| ---------------- | --------- | -------------------------------------- | ---------------- |
| `--text`         | `#14170F` | Texto principal y títulos              | **17.32 : 1** ✅ |
| `--text-muted`   | `#4B5243` | Texto secundario, fechas, pies de foto | **7.76 : 1** ✅  |
| `--text-lima`    | `#3D6B12` | Enlaces y etiquetas de colectas        | **6.07 : 1** ✅  |
| `--text-azul`    | `#135A94` | Enlaces y etiquetas de divulgación     | **6.88 : 1** ✅  |
| `--text-naranja` | `#A84E06` | Enlaces y etiquetas de talento local   | **5.34 : 1** ✅  |

### Fondos

| Token               | HEX       | Uso                     |
| ------------------- | --------- | ----------------------- |
| `--surface`         | `#FBFAF4` | Fondo general ("papel") |
| `--surface-card`    | `#FFFFFF` | Tarjetas                |
| `--surface-lima`    | `#EEF6E1` | Sección suave verde     |
| `--surface-cian`    | `#E3F5FB` | Sección suave azul      |
| `--surface-naranja` | `#FEF0DE` | Sección suave naranja   |
| `--border`          | `#E2E0D5` | Bordes y divisores      |

### Estados (todos ≥ 5.9 : 1 sobre papel y sobre blanco)

| Token       | HEX       | Uso                                         |
| ----------- | --------- | ------------------------------------------- |
| `--success` | `#2F6E14` | Formulario enviado                          |
| `--warning` | `#9A4A04` | Avisos ("faltan víveres")                   |
| `--error`   | `#B42318` | Errores del formulario                      |
| `--info`    | `#1A63A3` | Mensajes informativos                       |
| `--focus`   | `#135A94` | Anillo de foco, 3 px con 2 px de separación |

### Modo oscuro

Aprobado. Se mantiene `theme: 'system'` en `src/config.yaml`: el sitio sigue la preferencia del sistema y el botón sol/luna de AstroWind permite cambiarlo. Los tokens se redefinen bajo `.dark` (la clase que pone AstroWind en `<html>`); los nombres no cambian, solo los valores.

**Lo que NO cambia:** los colores de marca (`--bg-lima`, `--bg-cian`, `--bg-naranja`) siguen igual y siempre llevan texto tinta `#14170F` encima, en los dos modos. Botones primarios, etiquetas sticker, contadores y el bloque "Próxima colecta" se ven idénticos.

#### Texto (contraste sobre el fondo más claro de cada uno)

| Token            | Claro     | Oscuro    | Contraste oscuro (fondo / tarjeta) |
| ---------------- | --------- | --------- | ---------------------------------- |
| `--text`         | `#14170F` | `#F1F0E6` | **16.21 / 14.59 : 1** ✅ AAA       |
| `--text-muted`   | `#4B5243` | `#B5BAA8` | **9.32 / 8.39 : 1** ✅ AAA         |
| `--text-lima`    | `#3D6B12` | `#A6D86A` | **11.18 / 10.06 : 1** ✅ AAA       |
| `--text-azul`    | `#135A94` | `#6CC3EC` | **9.41 / 8.47 : 1** ✅ AAA         |
| `--text-naranja` | `#A84E06` | `#F9AE57` | **9.91 / 8.92 : 1** ✅ AAA         |

El texto principal es hueso, no blanco puro, para que no deslumbre.

#### Fondos

| Token               | Claro     | Oscuro                                |
| ------------------- | --------- | ------------------------------------- |
| `--surface`         | `#FBFAF4` | `#12140E` (negro verdoso)             |
| `--surface-card`    | `#FFFFFF` | `#1C1F17`                             |
| `--surface-lima`    | `#EEF6E1` | `#18210F`                             |
| `--surface-cian`    | `#E3F5FB` | `#0E1F26`                             |
| `--surface-naranja` | `#FEF0DE` | `#261A0C`                             |
| `--border`          | `#E2E0D5` | `#33382B`                             |
| Pie de página       | `#14170F` | `#0A0B07` + borde superior `--border` |

Todos los textos de la tabla anterior pasan AAA (≥ 8.3 : 1) también sobre las tres secciones suaves.

#### Estados

| Token       | Claro     | Oscuro    | Fondo de alerta (claro / oscuro) | Contraste oscuro (texto / fondo de alerta) |
| ----------- | --------- | --------- | -------------------------------- | ------------------------------------------ |
| `--success` | `#2F6E14` | `#86C95F` | `#EAF3E3` / `#202A18`            | **9.30 / 7.49 : 1** ✅                     |
| `--warning` | `#9A4A04` | `#F2A851` | `#FCF1E4` / `#2D2616`            | **9.27 / 7.49 : 1** ✅                     |
| `--error`   | `#B42318` | `#F4796C` | `#FBEAE8` / `#2D2019`            | **6.89 / 5.85 : 1** ✅                     |
| `--info`    | `#1A63A3` | `#6FB0E8` | `#E7F0F8` / `#1D2728`            | **7.99 / 6.59 : 1** ✅                     |
| `--focus`   | `#135A94` | `#6CC3EC` | —                                | **9.41 : 1** ✅                            |

#### Reglas del modo oscuro

- Lima, cian y naranja **sí** pasan como texto sobre fondo oscuro (lima `#8DC63F` = 9.08 : 1), pero se usan las versiones `--text-*` para que el código sea igual en los dos modos.
- La sombra sticker usa `--text`, así que en oscuro se vuelve hueso; el bloque naranja grande usa sombra negra para no brillar de más.
- Botón de WhatsApp: fondo `#0A0B07` con borde `--border`, para que se separe del fondo.
- Bloque "Desde 2013" en tinta: en oscuro pasa a `--surface-card` con borde `--border`.
- Campos de formulario: fondo `--surface-card`, texto `--text`, borde `--text` (14.59 : 1).
- Logo: se usa el mismo PNG transparente. En oscuro se nota un ligero halo en los bordes; se revisó en la vista previa y se aceptó.

---

## 2. Tipografía

Ambas fuentes se cargan con el Fonts API de Astro (`fonts` en `astro.config.ts`): se descargan de Google Fonts al compilar y se sirven desde el propio sitio, sin llamadas a Google al visitar. Archivo incluye el eje de ancho (`wdth` 75–100).

| Rol     | Fuente                                             | Paquete          | Por qué                                                                                                                          |
| ------- | -------------------------------------------------- | ---------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| Títulos | **Archivo** (variable, ancho 75–100, peso 800–900) | `--font-archivo` | Grotesca pesada y algo condensada, la más cercana al logotipo "BIO GEA". Aguanta títulos enormes en celular sin cortar palabras. |
| Texto   | **Figtree** (variable, 400–700)                    | `--font-figtree` | Muy legible en pantallas chicas, cálida y moderna sin verse infantil.                                                            |

Descarté las parejas "redondas" que sugirió la herramienta (Fredoka/Nunito, Baloo): se ven de app para niños, y el público es de 18 a 30 años.

### Escala (fluida, de celular 375 px a computadora 1280 px)

| Token     | Tamaño                                       | Fuente / peso         | Interlineado | Uso                                       |
| --------- | -------------------------------------------- | --------------------- | ------------ | ----------------------------------------- |
| `display` | `clamp(2.75rem, 1.6rem + 5.6vw, 6rem)`       | Archivo 900, ancho 80 | 0.92         | Frase del hero                            |
| `h1`      | `clamp(2.25rem, 1.5rem + 3.6vw, 4.25rem)`    | Archivo 900, ancho 85 | 0.95         | Título de página                          |
| `h2`      | `clamp(1.75rem, 1.3rem + 2.2vw, 3rem)`       | Archivo 800, ancho 90 | 1.0          | Título de sección                         |
| `h3`      | `clamp(1.25rem, 1.1rem + 0.7vw, 1.625rem)`   | Archivo 800           | 1.15         | Título de tarjeta                         |
| `lead`    | `clamp(1.125rem, 1.05rem + 0.4vw, 1.375rem)` | Figtree 500           | 1.5          | Subtítulos                                |
| `body`    | `1.0625rem` (17 px)                          | Figtree 400           | 1.6          | Texto corrido                             |
| `small`   | `0.875rem` (14 px)                           | Figtree 500           | 1.5          | Fechas, pies de foto                      |
| `label`   | `0.8125rem` (13 px), MAYÚSCULAS, +0.06em     | Figtree 700           | 1.2          | Solo stickers y contadores (`type-label`) |

Reglas:

- Los títulos siempre en minúsculas tipo oración, con `letter-spacing: -0.02em`.
- Ancho máximo del texto corrido: `65ch`. Usamos `text-wrap: balance` en títulos y `pretty` en párrafos.
- Nunca usamos texto menor a 13 px.
  En la Fase 2 las clases de tipografía quedaron como utilidades de Tailwind: `type-display`, `type-title-1`, `type-title-2`, `type-title-3`, `type-lead` y `type-label` (con prefijo `type-` y no `text-`, para que `twMerge` no las confunda con colores de texto). El texto introductorio sobre cada título va en minúsculas tipo oración con una hoja lima al lado, no en mayúsculas.

---

## 3. Espaciado, bordes, sombras y tarjetas

**Espaciado** (base 4 px, "espacioso"): `4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 96 · 128`.

| Contexto                   | Celular | Computadora                       |
| -------------------------- | ------- | --------------------------------- |
| Margen lateral de página   | 20 px   | 48 px (contenedor máximo 1200 px) |
| Separación entre secciones | 72 px   | 128 px                            |
| Separación entre tarjetas  | 16 px   | 24 px                             |
| Relleno de tarjeta         | 20 px   | 28 px                             |

**Bordes redondeados: la "hoja".** Es la firma del sitio. Una esquina muy redondeada y las demás discretas, como una hoja del logo:

| Token           | Valor                 | Uso                                                          |
| --------------- | --------------------- | ------------------------------------------------------------ |
| `--radius-sm`   | `8px`                 | Inputs, etiquetas                                            |
| `--radius-md`   | `16px`                | Tarjetas simples                                             |
| `--radius-leaf` | `48px 12px 48px 12px` | Fotos y tarjetas destacadas (en celular `32px 8px 32px 8px`) |
| `--radius-pill` | `999px`               | Botones                                                      |

**Sombras: duras, no difusas** (estilo cartel/sticker):

| Token                 | Valor                                                                 | Uso                                   |
| --------------------- | --------------------------------------------------------------------- | ------------------------------------- |
| `--shadow-sticker`    | `4px 4px 0 0 #14170F`                                                 | Botones y tarjetas al pasar el mouse  |
| `--shadow-sticker-lg` | `8px 8px 0 0 #14170F`                                                 | Tarjeta destacada ("Próxima colecta") |
| `--shadow-soft`       | `0 1px 2px rgb(20 23 15 / .06), 0 8px 24px -12px rgb(20 23 15 / .18)` | Tarjetas en reposo                    |

**Tarjetas:** fondo blanco, borde `1.5px` en `--border`, sombra suave, y foto arriba con el radio "hoja". Al pasar el mouse (o con foco de teclado) la tarjeta se desplaza `-2px, -2px`, el borde pasa a tinta y aparece la sombra sticker. **No** anidamos tarjetas dentro de tarjetas.

---

## 4. Fotos e íconos

### Fotos

- **Gente real en acción:** voluntarios cargando cajas, manos entregando, el público de un evento. Sacadas del Instagram de @biogeaac; mientras tanto, placeholders en `src/assets/images/biogea/` con nombres claros (`hero-colecta.jpg`, `colecta-ejemplo-1.jpg`…).
- **Tratamiento:** color natural, con un poco más de saturación y contraste (`filter: saturate(1.08) contrast(1.04)`). **Sin** filtros de color encima de las caras.
- **Recortes:** horizontales 4:3 en tarjetas, verticales 4:5 en el hero en celular (como en Instagram), 3:2 en galería. Siempre con `--radius-leaf`.
- **Superposiciones:**
  - Una etiqueta tipo sticker en la esquina (por ejemplo "COLECTA · DESPENSAS"), del color de la línea de trabajo, girada `-3deg`.
  - En el hero, un bloque de color sólido detrás de la foto, desplazado 16 px, como la sombra de una hoja.
  - Cuando hay texto sobre la foto, va sobre un degradado tinta de abajo a arriba (`rgb(20 23 15 / .75)` → transparente), nunca directo sobre la imagen.
- **Técnica:** componente `Image` de Astro, WebP, `loading="lazy"` (excepto el hero) y `width`/`height` siempre definidos para evitar saltos de diseño (CLS).

### Íconos

- **Tabler Icons** (AstroWind ya los trae con `astro-icon`): trazo de 2 px y puntas redondeadas.
- Tamaño de 24 px. Dentro de un círculo de 48 px con fondo del color de la línea de trabajo (por ejemplo, ícono tinta sobre lima).
- **Íconos por causa:**
  - `basket` (despensas)
  - `backpack` (útiles)
  - `soup` (cenas en hospitales)
  - `dog` (animales)
  - `shirt` (ropa)
  - `old` (tercera edad)
  - `horse-toy` (juguetes)
  - `alert-triangle` (emergencias)
  - `microscope` (divulgación)
  - `palette` (talento local)
  - Redes: `brand-instagram`, `brand-facebook`, `brand-whatsapp`
- Los decorativos llevan `aria-hidden="true"`. Los botones de solo ícono llevan `aria-label`.
- **Nunca** emojis como íconos.

---

## 5. Animaciones

Suaves, con propósito, y **cero** movimiento con `prefers-reduced-motion: reduce`. Sin librerías pesadas: CSS + un `IntersectionObserver` de unas 30 líneas (no GSAP, para cuidar el puntaje de Lighthouse).

| Animación                        | Detalle                                                     | Duración / curva                            |
| -------------------------------- | ----------------------------------------------------------- | ------------------------------------------- |
| Aparecer al hacer scroll         | `opacity 0→1` + `translateY(24px→0)`                        | 500 ms, `cubic-bezier(.2,.8,.2,1)`          |
| Escalonado en grupos de tarjetas | Retraso de 70 ms entre cada una (máximo 6)                  | —                                           |
| Contador de impacto              | Cuenta de 0 al valor cuando entra en pantalla, una sola vez | 1.6 s, `ease-out`                           |
| Hover en botón / tarjeta         | Se mueve `-2px,-2px` y aparece la sombra sticker            | 160 ms                                      |
| Etiquetas sticker                | Giro de `-3deg` a `0deg` al pasar el mouse                  | 200 ms                                      |
| Hojas del hero                   | Flotan lentamente (±6 px)                                   | 6 s en bucle, pausado si hay reduced-motion |

Solo animamos `transform` y `opacity`, nunca `width`, `height` ni `top`.

```css
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
  [data-reveal] {
    opacity: 1 !important;
    transform: none !important;
  }
}
```

El contador muestra directamente el número final si hay reduced-motion o si JavaScript no carga.

---

## 6. Componentes clave

### 6.1 Botón principal

Píldora lima con texto tinta y borde tinta. Al pasar el mouse "se despega" como sticker. Mide como mínimo 48 px de alto. La variante secundaria es igual pero con fondo transparente.

```html
<a href="/como-ayudar" class="btn-primary">
  Quiero ayudar
  <svg aria-hidden="true"><!-- tabler arrow-right --></svg>
</a>
```

```css
.btn-primary {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  min-height: 48px;
  padding: 0.75rem 1.5rem;
  border-radius: 999px;
  border: 2px solid var(--text);
  background: var(--bg-lima);
  color: var(--text);
  font:
    700 1.0625rem/1 'Figtree Variable',
    sans-serif;
  box-shadow: 0 0 0 0 var(--text);
  transition:
    transform 160ms ease,
    box-shadow 160ms ease;
}
.btn-primary:hover {
  transform: translate(-2px, -2px);
  box-shadow: 4px 4px 0 0 var(--text);
}
.btn-primary:active {
  transform: translate(0, 0);
  box-shadow: 0 0 0 0 var(--text);
}
.btn-primary:focus-visible {
  outline: 3px solid var(--focus);
  outline-offset: 3px;
}
```

### 6.2 Tarjeta de colecta

```
┌──────────────────────────────╮   ← radio "hoja": arriba-izq y abajo-der muy redondeados
│  [ FOTO 4:3 ]                │
│   ╭─────────────────────╮    │
│   │ DESPENSAS  (sticker │    │   ← etiqueta en color de la causa, girada -3°
│   ╰─────────────────────╯    │
├──────────────────────────────┤
│ 12 OCT 2025 · Culiacán       │   ← small, text-muted
│ Colecta de despensas para    │   ← h3 Archivo 800
│ familias de [PLACEHOLDER]    │
│                              │
│  ▣ [##] despensas  ▣ [##] fam│   ← mini cifras con ícono (o placeholder)
│                              │
│  Ver colecta →               │   ← enlace en text-lima; toda la tarjeta es clicable
╰──────────────────────────────┘
```

- Es un solo enlace `<a>` que envuelve la tarjeta (el título es el nombre accesible).
- La etiqueta de causa usa el color de su línea de trabajo:
  - Colectas: fondo lima.
  - Emergencia: fondo naranja, con el texto "EMERGENCIA" y el ícono `alert-triangle`.
- Si la colecta todavía no tiene cifras, el bloque de cifras se oculta (no se muestran ceros).
- La variante **"Próxima colecta"** es más grande, sobre fondo naranja, con `--shadow-sticker-lg`. Incluye fecha, lugar y una lista de víveres con casillas visuales.

### 6.3 Contador de impacto

```
╭──────────────╮ ╭──────────────╮ ╭──────────────╮ ╭──────────────╮
│ desde        │ │ [####]       │ │ [####]       │ │ [####]       │  ← Archivo 900, display
│ 2013         │ │ despensas    │ │ familias     │ │ voluntarios  │  ← label
╰──────────────╯ ╰──────────────╯ ╰──────────────╯ ╰──────────────╯
   fondo tinta      fondo lima       fondo cian       fondo naranja
```

- Fila de 4 bloques (2 × 2 en celular), cada uno de un color de la marca y con radio "hoja".
- Es el único lugar donde el número es más grande que el título de la sección.
- El único dato real hoy es **"desde 2013"**. Los demás se muestran como `[PLACEHOLDER]` hasta que la fundación los dé. No se anima un número inventado.
- Accesibilidad:
  - El número final está en el HTML desde el inicio (`data-count="1200"`); la animación solo lo recorre.
  - Lleva `aria-live="off"`, para que el lector de pantalla no lea cada paso de la cuenta.

```html
<div class="stat stat--lima" data-reveal>
  <span class="stat__num" data-count="[PLACEHOLDER]">[PLACEHOLDER]</span>
  <span class="stat__label">despensas entregadas</span>
</div>
```

---

## 7. Checklist que aplica en las fases 2 y 3

- [ ] Contraste AA en todo el texto (usar los tokens `--text-*`, nunca los de marca como texto).
- [ ] Foco visible en todo lo interactivo; enlace "Saltar al contenido".
- [ ] Botones y enlaces táctiles de mínimo 44 × 44 px, con 8 px de separación.
- [ ] `prefers-reduced-motion` respetado.
- [ ] Imágenes WebP con `width`/`height` y lazy loading; hero con `fetchpriority="high"`.
- [ ] Sin scroll horizontal en 375 px.
- [ ] Íconos SVG (Tabler), sin emojis.
- [ ] Cero colores de la plantilla AstroWind.
