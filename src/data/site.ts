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

export type Service = {
  id: string;
  name: string;
  short: string;
  option: string;
  pitch: string;
  examples: string[];
  color: string;
  ink: string;
};

export const services: Service[] = [
  {
    id: 'desarrollo',
    name: 'Desarrollo de aplicaciones',
    short: 'Web, escritorio y Android. Puntos de venta, inventarios, accesos.',
    option: 'Una aplicación o sistema',
    pitch: 'Sistemas web, de escritorio o Android hechos para cómo trabaja tu negocio.',
    examples: ['Puntos de venta', 'Inventarios', 'Control de accesos', 'Registro de visitas', 'Dashboards y reportes'],
    color: '#0464E9',
    ink: '#FFFFFF',
  },
  {
    id: 'automatizacion',
    name: 'Automatización',
    short: 'n8n, procesos programados y datos de documentos.',
    option: 'Automatizar un proceso',
    pitch: 'Lo que hoy capturas o copias a mano, lo hace un proceso que corre solo.',
    examples: ['Flujos con n8n', 'Procesos programados', 'Datos de PDF y documentos', 'Reportes automáticos'],
    color: '#00C2E8',
    ink: '#03173A',
  },
  {
    id: 'soporte',
    name: 'Soporte técnico y equipo',
    short: 'Reparación, mantenimiento y venta de computadoras.',
    option: 'Soporte técnico o equipo',
    pitch: 'Lo que falle en tus computadoras lo arreglamos, en tu negocio o a distancia. Y te vendemos el equipo ya configurado.',
    examples: ['Reparación', 'Mantenimiento', 'Impresoras', 'Respaldos', 'Venta de computadoras y laptops'],
    color: '#13607A',
    ink: '#FFFFFF',
  },
  {
    id: 'redes',
    name: 'Redes e infraestructura',
    short: 'Cableado, cámaras, switches, access points, control de acceso.',
    option: 'Redes, cámaras o control de acceso',
    pitch: 'Vendemos, instalamos y configuramos tu red y tus cámaras. Si ya tienes equipo, lo revisamos y lo dejamos funcionando.',
    examples: ['Cableado estructurado', 'Cámaras CCTV', 'Switches y routers', 'Access points', 'Control de acceso'],
    color: '#10E36A',
    ink: '#03173A',
  },
];

/** Íconos (trazos SVG) por servicio, para menú y tarjetas. */
export const serviceIcons: Record<string, string> = {
  desarrollo: '<path d="M8 7l-5 5 5 5M16 7l5 5-5 5"/>',
  automatizacion: '<circle cx="5" cy="6" r="2"/><circle cx="19" cy="6" r="2"/><circle cx="12" cy="18" r="2"/><path d="M7 6h10M6 8l5 8M18 8l-5 8"/>',
  soporte: '<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.6 2.6-2.4-.6-.6-2.4z"/>',
  redes: '<rect x="9" y="3" width="6" height="5" rx="1"/><rect x="2" y="16" width="6" height="5" rx="1"/><rect x="16" y="16" width="6" height="5" rx="1"/><path d="M12 8v4M5 16v-2h14v2"/>',
};
