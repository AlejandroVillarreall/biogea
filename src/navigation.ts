import { getPermalink, getBlogPermalink } from './utils/permalinks';

// Datos oficiales de Bio Gea (prompt-bio-gea.md). Cámbialos solo aquí.
export const CONTACT = {
  email: 'biogea.oficial@gmail.com',
  instagram: 'https://instagram.com/biogeaac',
  instagramHandle: '@biogeaac',
  facebook: 'https://www.facebook.com/biogeaorg',
  whatsapp: '667 506 0299',
  location: '[DIRECCIÓN O ZONA]',
};

/**
 * Clave de Web3Forms para el formulario de Contacto. Hoy es la del correo
 * personal; al entregar el sitio se cambia por una generada con
 * biogea.oficial@gmail.com en https://web3forms.com (gratis, solo pide el correo).
 */
export const WEB3FORMS_ACCESS_KEY = '[WEB3FORMS_ACCESS_KEY]';

/** true si el dato todavía es un marcador como "[NÚMERO]" (no se muestra como enlace). */
export const isPlaceholder = (value: string) => /^\[.*\]$/.test(value.trim());

/** Enlace de WhatsApp a partir del número. Un número de 10 dígitos se toma como de México (+52). */
export const whatsappHref = (text = '') => {
  if (isPlaceholder(CONTACT.whatsapp)) return undefined;
  const digits = CONTACT.whatsapp.replace(/\D/g, '');
  const international = digits.length === 10 ? `52${digits}` : digits;
  return `https://wa.me/${international}${text ? `?text=${encodeURIComponent(text)}` : ''}`;
};

export const headerData = {
  links: [
    { text: 'Colectas', href: getBlogPermalink() },
    { text: 'Cómo ayudar', href: getPermalink('/como-ayudar') },
    { text: 'Nosotros', href: getPermalink('/about') },
    { text: 'Contacto', href: getPermalink('/contact') },
  ],
  actions: [{ variant: 'primary' as const, text: 'Quiero ayudar', href: getPermalink('/como-ayudar') }],
};

export const footerData = {
  links: [
    {
      title: 'Bio Gea',
      links: [
        { text: 'Colectas', href: getBlogPermalink() },
        { text: 'Cómo ayudar', href: getPermalink('/como-ayudar') },
        { text: 'Nosotros', href: getPermalink('/about') },
        { text: 'Contacto', href: getPermalink('/contact') },
      ],
    },
  ],
  secondaryLinks: [{ text: 'Aviso de privacidad', href: getPermalink('/privacy') }],
  socialLinks: [
    { ariaLabel: 'Instagram de Bio Gea', icon: 'tabler:brand-instagram', href: CONTACT.instagram },
    { ariaLabel: 'Facebook de Bio Gea', icon: 'tabler:brand-facebook', href: CONTACT.facebook },
  ],
  footNote: '',
};
