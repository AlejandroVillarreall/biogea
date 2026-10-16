/**
 * Genera la imagen que aparece al compartir el sitio en WhatsApp, Facebook o
 * Instagram (1200 × 628): logo y frase a la izquierda, foto a la derecha.
 *
 * Uso:
 *   npm run imagen:compartir -- <ruta-de-la-foto> [posición]
 *
 * Ejemplos:
 *   npm run imagen:compartir -- src/assets/images/colectas/utiles-ejercito-de-salvacion/ejercito_sal_colecta_utiles.jpg
 *   npm run imagen:compartir -- imagenes/mi-foto.jpg left
 *
 * La posición indica qué parte de la foto se conserva al recortarla:
 * center (por defecto), left, right, top, bottom o attention (lo más llamativo).
 * El resultado se guarda en src/assets/images/default.png. Después corre `npm run build`.
 */
import { writeFileSync } from 'node:fs';
import sharp from 'sharp';

const [photoPath, position = 'center'] = process.argv.slice(2);
if (!photoPath) {
  console.error('Falta la foto. Ejemplo: npm run imagen:compartir -- imagenes/mi-foto.jpg');
  process.exit(1);
}

const OUTPUT = 'src/assets/images/default.png';
const W = 1200;
const H = 628;
const PHOTO_W = 600;

(async () => {
  const photo = await sharp(photoPath).resize(PHOTO_W, H, { fit: 'cover', position }).png().toBuffer();
  const logo = await sharp('src/assets/images/biogea/logo-bio-gea.png')
    .resize(120, 120, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png()
    .toBuffer();
  const text = Buffer.from(`<svg width="${W}" height="${H}">
    <rect x="${W - PHOTO_W - 10}" y="0" width="10" height="${H}" fill="#8DC63F"/>
    <text x="64" y="292" font-family="Arial Black, Arial" font-weight="900" font-size="64" fill="#14170F" letter-spacing="-2">Juntos movemos</text>
    <text x="64" y="366" font-family="Arial Black, Arial" font-weight="900" font-size="64" fill="#14170F" letter-spacing="-2">Culiacán hacia</text>
    <text x="64" y="440" font-family="Arial Black, Arial" font-weight="900" font-size="64" fill="#14170F" letter-spacing="-2">la paz.</text>
    <text x="64" y="520" font-family="Arial" font-weight="700" font-size="26" fill="#4B5243">Bio Gea Asociación Civil · desde 2013</text>
  </svg>`);

  // Se genera en memoria y luego se escribe, así funciona aunque la imagen esté abierta en un visor.
  const result = await sharp({ create: { width: W, height: H, channels: 4, background: '#FBFAF4' } })
    .composite([
      { input: photo, left: W - PHOTO_W, top: 0 },
      { input: logo, left: 56, top: 70 },
      { input: text, left: 0, top: 0 },
    ])
    .png()
    .toBuffer();
  writeFileSync(OUTPUT, result);
  console.log(`Listo: ${OUTPUT}. Corre "npm run build" para usarla en el sitio.`);
})().catch((error) => {
  console.error(`No se pudo generar la imagen: ${error.message}`);
  process.exit(1);
});
