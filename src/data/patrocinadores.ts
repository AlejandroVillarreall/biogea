import type { ImageMetadata } from 'astro';

import lluviaTapia from '~/assets/images/biogea/patrocinadores/lluvia-tapia-terramar.webp';
import diana from '~/assets/images/biogea/patrocinadores/diana-pasteleria.webp';
import salma from '~/assets/images/biogea/patrocinadores/salma-hernandez-makeup.webp';
import valhalla from '~/assets/images/biogea/patrocinadores/valhalla.webp';
import casiana from '~/assets/images/biogea/patrocinadores/estetica-casiana.webp';
import spacio from '~/assets/images/biogea/patrocinadores/spacio-integral.webp';
import yuriko from '~/assets/images/biogea/patrocinadores/tamaleria-yuriko.webp';
import casianaValleAlto from '~/assets/images/biogea/patrocinadores/casiana-valle-alto.webp';

/**
 * Patrocinadores y aliados (sección de Nosotros). Logos recortados de
 * imagenes/patrocinadores.jpg y imagenes/patrocinadores2.jpg.
 * Para agregar uno: pon su logo cuadrado en src/assets/images/biogea/patrocinadores/,
 * impórtalo arriba y agrégalo a la lista.
 */
export interface Patrocinador {
  nombre: string;
  logo: ImageMetadata;
  instagram?: string;
}

export const PATROCINADORES: Patrocinador[] = [
  { nombre: 'Lluvia Tapia Terramar Brands', logo: lluviaTapia, instagram: '_.lluviatapiatm' },
  { nombre: 'Diana Pastelería', logo: diana, instagram: 'pasteleria_diana' },
  { nombre: 'Salma Hernández Make Up Artist', logo: salma, instagram: 'salmahdezmakeup' },
  { nombre: 'Valhalla Man’s Accesories', logo: valhalla, instagram: 'dereck_arcemx' },
  { nombre: 'Estética Casiana', logo: casiana, instagram: 'casianaestetica' },
  { nombre: 'Spacio Integral', logo: spacio, instagram: 'spaciointegral_' },
  { nombre: 'Tamalería Yuriko', logo: yuriko },
  { nombre: 'Casiana Valle Alto', logo: casianaValleAlto, instagram: 'casiana_vallealto' },
];
