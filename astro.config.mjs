import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Dominio del sitio. En Vercel se toma solo el dominio de producción del proyecto
// (hoy pragmadev-landing.vercel.app; al conectar pragmadev.com.mx pasa a ser ese).
const prod = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const site = prod ? `https://${prod}` : 'https://pragmadev.com.mx';

export default defineConfig({
  site,
  integrations: [sitemap()],
});
