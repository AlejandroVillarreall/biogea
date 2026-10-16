/**
 * Bloque "Próxima colecta" de la página de inicio.
 * Cambia estos datos cada vez que se anuncie una colecta nueva.
 * Con `mostrar: false` el bloque desaparece (por ejemplo, cuando no hay ninguna activa).
 */
export const PROXIMA_COLECTA = {
  mostrar: true,
  titulo: '[PLACEHOLDER] Nombre de la próxima colecta',
  fecha: '[FECHA]',
  lugar: '[LUGAR O PUNTOS DE ACOPIO]',
  /** Lo que más se necesita. `listo: true` lo marca como ya cubierto. */
  necesidades: [
    { texto: '[PLACEHOLDER] Artículo que se necesita', listo: false },
    { texto: '[PLACEHOLDER] Artículo que se necesita', listo: false },
    { texto: '[PLACEHOLDER] Artículo que se necesita', listo: false },
  ],
};
