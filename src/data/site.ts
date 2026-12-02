// Datos del sitio en un solo lugar. Lo marcado como "pendiente" se confirma con Ernesto.

// 52 = México + los 10 dígitos. Se puede cambiar en Vercel con PUBLIC_WHATSAPP_NUMBER.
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
  pitch: string;
  examples: string[];
  message: string;
  color: string;
  ink: string;
};

export const services: Service[] = [
  {
    id: 'desarrollo',
    name: 'Desarrollo a la medida',
    short: 'Sistemas, apps, inventarios, puntos de venta',
    pitch: 'Para cuando Excel y las libretas ya no alcanzan. Hacemos el sistema que tu negocio necesita, a su medida y por etapas.',
    examples: ['Sistemas web', 'Apps móviles', 'Inventarios', 'Puntos de venta', 'Dashboards de ventas', 'Control de visitas'],
    message: 'Hola, me interesa un sistema a la medida para mi negocio.',
    color: '#0464E9',
    ink: '#FFFFFF',
  },
  {
    id: 'automatizacion',
    name: 'Automatización e IA',
    short: 'Procesos que trabajan solos',
    pitch: 'Lo que hoy capturas o copias a mano todos los días, lo hace un flujo automático. Conectamos tus apps y usamos IA para leer documentos.',
    examples: ['Flujos con n8n', 'Facturas leídas con IA', 'Mensajes de WhatsApp', 'Reportes automáticos', 'Excel, PDF y correo'],
    message: 'Hola, me interesa automatizar un proceso de mi negocio.',
    color: '#00C2E8',
    ink: '#03173A',
  },
  {
    id: 'soporte',
    name: 'Soporte técnico',
    short: 'Mantenimiento y solución de problemas',
    pitch: 'Cuando algo falla, alguien que sabe lo resuelve. Y con mantenimiento a tiempo, falla mucho menos.',
    examples: ['Soporte a equipos y usuarios', 'Mantenimiento preventivo', 'Respaldos', 'Soporte mensual', 'Diagnóstico de fallas'],
    message: 'Hola, necesito soporte técnico.',
    color: '#13607A',
    ink: '#FFFFFF',
  },
  {
    id: 'equipo',
    name: 'Equipo e infraestructura',
    short: 'Computadoras, redes y CCTV',
    pitch: 'Te recomendamos, vendemos e instalamos el equipo correcto, configurado y listo para trabajar.',
    examples: ['Laptops y computadoras', 'Redes e internet en oficina', 'Cámaras CCTV', 'Instalación y configuración'],
    message: 'Hola, me interesa cotizar equipo (computadoras, red o cámaras).',
    color: '#10E36A',
    ink: '#03173A',
  },
];
