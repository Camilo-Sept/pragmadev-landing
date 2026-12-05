// Los 4 servicios. Este archivo no lee variables de entorno: lo importan la página y la función
// /api/contacto (que valida el campo "¿Qué necesitas?" contra serviceOptions).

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

/** Opción extra del formulario para quien no sabe qué necesita. */
export const ASESORIA = 'No estoy seguro, quiero asesoría';

/** Lista blanca de lo que puede llegar en el campo "servicio" del formulario. */
export const serviceOptions: string[] = [...services.map((s) => s.option), ASESORIA];
