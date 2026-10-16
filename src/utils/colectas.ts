import type { ImageMetadata } from 'astro';
import { cleanSlug } from './permalinks';

/**
 * Causas de las colectas: ícono (Tabler) y color de la etiqueta sticker.
 * La causa se escribe en el campo `category` de cada colecta. Si una causa
 * no está en esta lista, se muestra con el ícono genérico y fondo lima.
 */
const CAUSAS: Record<string, { icon: string; tone: 'lima' | 'cian' | 'naranja' }> = {
  despensas: { icon: 'tabler:basket', tone: 'lima' },
  'utiles-escolares': { icon: 'tabler:backpack', tone: 'lima' },
  'comidas-en-hospitales': { icon: 'tabler:soup', tone: 'lima' },
  'comida-y-ropa': { icon: 'tabler:shirt', tone: 'lima' },
  ropa: { icon: 'tabler:shirt', tone: 'lima' },
  animales: { icon: 'tabler:dog', tone: 'lima' },
  'tercera-edad': { icon: 'tabler:old', tone: 'lima' },
  juguetes: { icon: 'tabler:horse-toy', tone: 'lima' },
  'ninas-y-ninos': { icon: 'tabler:mood-kid', tone: 'lima' },
  emergencia: { icon: 'tabler:alert-triangle', tone: 'naranja' },
  'talento-local': { icon: 'tabler:palette', tone: 'naranja' },
  divulgacion: { icon: 'tabler:microscope', tone: 'cian' },
};

const TONE_CLASS = { lima: 'bg-lima', cian: 'bg-cian', naranja: 'bg-naranja' };

export const getCausa = (title?: string) => {
  const slug = cleanSlug(title || '');
  const causa = CAUSAS[slug] ?? { icon: 'tabler:heart-handshake', tone: 'lima' as const };
  return { slug, title: title || '', icon: causa.icon, toneClass: TONE_CLASS[causa.tone] };
};

/**
 * Galería automática: TODAS las fotos que estén en
 * `src/assets/images/colectas/<nombre-de-la-colecta>/` aparecen en su página,
 * ordenadas por nombre de archivo. Para agregar fotos basta con copiarlas ahí.
 * El nombre de la carpeta es el mismo que el del archivo .md de la colecta.
 */
const galleryImages = import.meta.glob<{ default: ImageMetadata }>(
  '/src/assets/images/colectas/*/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG,WEBP,AVIF}',
  { eager: true }
);

export const getGallery = (slug: string): Array<{ src: ImageMetadata; file: string }> =>
  Object.entries(galleryImages)
    .filter(([path]) => path.split('/').at(-2) === slug)
    .map(([path, mod]) => ({ src: mod.default, file: path.split('/').at(-1) ?? '' }))
    .sort((a, b) => a.file.localeCompare(b.file, 'es', { numeric: true }));

/** Portada: la imagen indicada en la colecta o, si no hay, la primera foto de su carpeta. */
export const getCover = (slug: string, image?: ImageMetadata | string) => image || getGallery(slug)[0]?.src;

// Las fechas del frontmatter (2026-09-14) se leen como medianoche UTC; se formatean
// en UTC para que no se recorran un día al convertirlas a la hora de Culiacán.
const dateFormatter = new Intl.DateTimeFormat('es-MX', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
});
export const formatFecha = (date: Date) => dateFormatter.format(date);
