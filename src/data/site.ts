// Datos del sitio en un solo lugar. Lo marcado como "pendiente" se confirma con Ernesto.

// 52 = México + los 10 dígitos. Se puede cambiar en Cloudflare Pages con PUBLIC_WHATSAPP_NUMBER.
const whatsappNumber = (import.meta.env.PUBLIC_WHATSAPP_NUMBER || '526568262112').trim();

export const site = {
  name: 'PragmaDev',
  tagline: 'Desarrollo, soporte y automatización',
  city: 'Ciudad Juárez, Chihuahua',
  email: 'ventas@pragmadev.com.mx',
  phone: '656 826 2112',
  phoneHref: 'tel:+526568262112',
  cotizadorUrl: import.meta.env.PUBLIC_COTIZADOR_URL || 'https://app.pragmadev.com.mx', // subdominio del cotizador: pendiente
  hasWhatsapp: whatsappNumber.length > 0,
  whatsappNumber,
  hours: 'Lunes a sábado, 8:00 a 18:00',
};

/** Enlace a WhatsApp con mensaje prellenado. Sin número configurado, lleva al formulario. */
export function whatsappLink(message = 'Hola, vi su página y me interesa información.') {
  if (!whatsappNumber) return '#contacto';
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}

// Los servicios viven en servicios.ts (sin variables de entorno) para que la función /api/contacto
// también los pueda usar.
export { services, ASESORIA, serviceOptions } from './servicios';
export type { Service } from './servicios';

/** Íconos (trazos SVG) por servicio, para menú y tarjetas. */
export const serviceIcons: Record<string, string> = {
  desarrollo: '<path d="M8 7l-5 5 5 5M16 7l5 5-5 5"/>',
  automatizacion: '<circle cx="5" cy="6" r="2"/><circle cx="19" cy="6" r="2"/><circle cx="12" cy="18" r="2"/><path d="M7 6h10M6 8l5 8M18 8l-5 8"/>',
  soporte: '<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.6 2.6-2.4-.6-.6-2.4z"/>',
  redes: '<rect x="9" y="3" width="6" height="5" rx="1"/><rect x="2" y="16" width="6" height="5" rx="1"/><rect x="16" y="16" width="6" height="5" rx="1"/><path d="M12 8v4M5 16v-2h14v2"/>',
};
