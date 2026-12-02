import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Dominio oficial. Hospedaje: Cloudflare Pages (gratis, permite uso comercial).
export default defineConfig({
  site: 'https://pragmadev.com.mx',
  integrations: [sitemap()],
});
