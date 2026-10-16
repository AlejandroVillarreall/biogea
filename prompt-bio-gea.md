# Prompt: Sitio web de Bio Gea A.C.

Vamos a construir el sitio web de Bio Gea sobre la plantilla AstroWind (ya está en esta carpeta).

## Contexto

Bio Gea Asociación Civil (Bio Gea A.C.) es una fundación de Culiacán, Sinaloa, que organiza colectas de víveres y los entrega a [A QUIÉN APOYAN: familias, comunidades, albergues...]. Hoy comparten su trabajo en Instagram y Facebook. El sitio debe mostrar ese trabajo con un diseño mucho más llamativo, pensado para jóvenes de 18 a 30 años, para que se sumen como voluntarios o donen víveres.

### Datos oficiales (úsalos tal cual, no los inventes ni los cambies)

- **Nombre completo:** Bio Gea Asociación Civil
- **Nombre corto para logo y menú:** Bio Gea
- **Instagram:** @biogeaac → https://instagram.com/biogeaac
- **Facebook:** [URL DE FACEBOOK]
- **Correo:** biogea.oficial@gmail.com
- **WhatsApp:** [NÚMERO]
- **Ubicación:** [DIRECCIÓN O ZONA]

### Importante: es una propuesta sorpresa

Este sitio es un regalo para la fundación y todavía no lo saben. Por eso:

- El contenido sale de lo que ya publicaron en su Instagram (@biogeaac): textos, fotos y fechas de colectas. Lo que no esté publicado queda como `[PLACEHOLDER]`.
- No inventes cifras de impacto, testimonios ni nombres de personas: ellos los llenarán al revisarlo.
- Por ahora el formulario envía a mi correo personal ([MI CORREO]); al entregarlo se cambia a biogea.oficial@gmail.com.
- Se publicará primero solo en `biogea.pages.dev` para mostrárselo. Nada de dominio propio todavía.

### Condiciones

- Sin tienda, sin carrito, sin pagos en línea. Es un sitio informativo.
- Primero celular (la mayoría llegará desde Instagram), pero que se vea excelente en computadora.
- Sitio 100% estático, publicado gratis en Cloudflare Pages (o GitHub Pages).
- Todo el contenido en español de México, con tono cercano, positivo y directo.

## Skills que vas a usar

1. **ui-ux-pro-max**: para generar el sistema de diseño de Bio Gea.
2. **frontend-design**: para aplicarlo con una dirección visual con personalidad, que no se vea como plantilla genérica.

Si alguna de las dos no está disponible, avísame antes de continuar.

## FASE 1: Sistema de diseño (con ui-ux-pro-max)

Genera el sistema de diseño de Bio Gea, considerando: fundación sin fines de lucro, colectas de víveres, comunidad, esperanza, naturaleza ("Gea" = tierra), público joven.

Entrégame:

- **Paleta:** primario, secundario, acento, fondos, texto, estados. Con códigos HEX y contraste mínimo WCAG AA. [Si la fundación tiene colores o logo: COLORES AQUÍ]
- **Tipografía:** una fuente para títulos con personalidad y una para texto muy legible en celular (Google Fonts o Fontsource), con escala de tamaños.
- **Espaciado,** bordes redondeados, sombras y estilo de las tarjetas.
- **Estilo de fotos** (tratamiento, recortes, superposiciones) y de íconos.
- **Animaciones:** suaves, al hacer scroll, que respeten `prefers-reduced-motion`.
- **3 ejemplos de componentes clave:** botón principal, tarjeta de colecta, contador de impacto.

Guárdalo en `docs/design-system.md` y **DETENTE**. Muéstrame un resumen y espera mi aprobación.

## FASE 2: Aplicar el sistema a AstroWind (con frontend-design)

Cuando lo apruebe:

- Pasa los colores y las fuentes a la configuración de AstroWind (`src/components/CustomStyles.astro`, la configuración de Tailwind y `src/config.yaml`). Que no queden colores de la plantilla original. Que funcione el modo oscuro, o desactívalo si no queda bien.
- Configura `src/config.yaml`: nombre "Bio Gea", título "Bio Gea Asociación Civil", descripción, idioma es-MX y redes sociales (Instagram @biogeaac y Facebook).
- Elimina las páginas y widgets de demostración que no usemos (pricing, services, landings de ejemplo, etc.), sin romper el build.
- Personaliza los widgets (Hero, Stats, Features, Steps, CallToAction, Contact) con el nuevo estilo para que no se reconozcan como AstroWind.

## FASE 3: Páginas y contenido

1. **Inicio**
   - Hero con frase fuerte, foto grande y botones "Quiero ayudar" y "Ver colectas".
   - Contadores de impacto animados: [despensas entregadas, familias apoyadas, voluntarios, colectas realizadas].
   - Últimas 3 colectas en tarjetas.
   - Bloque "Próxima colecta": fecha, lugar y lista de víveres que se necesitan.
   - Llamado final a sumarse.

2. **Colectas**
   - Usa el blog de AstroWind como "Colectas". Cada colecta es un archivo Markdown con título, fecha, lugar, portada, galería de fotos, texto y cifras (kilos/despensas/familias).
   - Crea 3 colectas de ejemplo claramente marcadas como EJEMPLO para reemplazarlas después.
   - Cambia rutas y textos de "blog" a "colectas".

3. **Cómo ayudar**
   - Voluntariado, donar víveres (qué se acepta y qué no), centros de acopio, compartir en redes.
   - Botón de WhatsApp: [NÚMERO].

4. **Nosotros**
   - Historia, misión, el equipo y lo que hace única a Bio Gea Asociación Civil.

5. **Contacto**
   - Formulario con Web3Forms. Deja la access key en una sola variable fácil de cambiar (`[WEB3FORMS_ACCESS_KEY]`): por ahora será la de mi correo personal y al entregarlo se cambiará por una generada con biogea.oficial@gmail.com.
   - Botón de WhatsApp [NÚMERO], Instagram @biogeaac, Facebook [URL DE FACEBOOK], correo biogea.oficial@gmail.com y ubicación [DIRECCIÓN O ZONA].

6. **Aviso de privacidad**
   - Sencillo, conforme a la LFPDPPP, con Bio Gea Asociación Civil como responsable de los datos y biogea.oficial@gmail.com como contacto.
   - Enlazado en el pie de página y junto al formulario.

**Pie de página (todas las páginas):** "Bio Gea Asociación Civil", el correo biogea.oficial@gmail.com, íconos de Instagram y Facebook, y enlace al aviso de privacidad.

## Requisitos técnicos

- Imágenes con el componente `Image` de Astro, en WebP y con lazy loading. Usa fotos de placeholder en `src/assets/images/biogea/` con nombres claros para cambiarlas después.
- Accesibilidad: textos alternativos, foco visible, contraste AA, botones de mínimo 44px.
- SEO básico: títulos y descripciones por página, Open Graph con imagen para que se vea bien al compartir en WhatsApp e Instagram, sitemap.
- Meta de Lighthouse: 90+ en rendimiento, accesibilidad y SEO en celular.
- No inventes cifras ni datos reales de la fundación: usa `[PLACEHOLDER]` donde falte información.

## Al terminar

- Corre `npm run build` y corrige cualquier error.
- Revisa el sitio en 375px (celular) y 1280px (computadora).
- Agrega al `README.md`:
  - a) cómo agregar una nueva colecta en 5 pasos, explicado para alguien que no programa
  - b) cómo publicar en Cloudflare Pages (comando de build y carpeta `dist`)
  - c) cómo conectar un dominio propio en el futuro
- Dame una lista de todos los `[PLACEHOLDER]` que tengo que llenar con datos reales.
