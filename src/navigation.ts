import { getPermalink, getBlogPermalink } from './utils/permalinks';
import contacto from './data/contacto.json';

// Datos de contacto de Bio Gea. Se editan desde el panel (Pages CMS → Contacto),
// que guarda src/data/contacto.json.
const instagramUser = contacto.instagram.trim().replace(/^@/, '');
export const CONTACT = {
  email: contacto.email,
  instagram: `https://instagram.com/${instagramUser}`,
  instagramHandle: `@${instagramUser}`,
  facebook: contacto.facebook,
  /** El primero es el principal (botones de "Escríbenos por WhatsApp"); Contacto muestra todos. */
  whatsapp: contacto.whatsapp.filter((number) => number.trim()),
};

/**
 * Clave de Web3Forms para el formulario de Contacto. Se genera con
 * biogea.oficial@gmail.com en https://web3forms.com (gratis, solo pide el correo)
 * y se pega en el panel (Contacto → Clave del formulario).
 */
export const WEB3FORMS_ACCESS_KEY = contacto.web3forms;

/** true si el dato todavía es un marcador como "[NÚMERO]" (no se muestra como enlace). */
export const isPlaceholder = (value: string) => /^\[.*\]$/.test(value.trim());

/** Enlace de WhatsApp a partir del número. Un número de 10 dígitos se toma como de México (+52). */
export const whatsappHref = (text = '', number: string | undefined = CONTACT.whatsapp[0]) => {
  if (!number || isPlaceholder(number)) return undefined;
  const digits = number.replace(/\D/g, '');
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
