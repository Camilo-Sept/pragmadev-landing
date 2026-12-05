import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { createHash } from 'node:crypto';
import { JS_FLAG } from './src/scripts/inline.mjs';

// Hash del script en línea del <head> (Astro no calcula el de los scripts is:inline).
const sha256 = (s) => `sha256-${createHash('sha256').update(s).digest('base64')}`;

// Dominio oficial. Hospedaje: Cloudflare Pages (gratis, permite uso comercial).
export default defineConfig({
  site: 'https://pragmadev.com.mx',
  // Las páginas viven en carpetas (/aviso-de-privacidad/index.html): enlaces, canónica y sitemap con barra final.
  trailingSlash: 'always',
  integrations: [sitemap()],
  // No usamos bloques de código; sin Shiki (choca con la CSP).
  markdown: { syntaxHighlight: false },
  security: {
    // CSP en un <meta> con hashes de los scripts y estilos que genera Astro (solo en el build).
    // frame-ancestors, base-uri, object-src y form-action van en la cabecera (public/_headers):
    // frame-ancestors no funciona dentro de un <meta>.
    csp: {
      directives: [
        "default-src 'self'",
        "img-src 'self' data:",
        "font-src 'self'",
        // Cloudflare Web Analytics (lo inyecta Cloudflare): su script y a dónde manda las visitas.
        "connect-src 'self' https://cloudflareinsights.com",
      ],
      scriptDirective: { hashes: [sha256(JS_FLAG)], resources: ["'self'", 'https://static.cloudflareinsights.com'] },
      // Estilos: los de Astro van por hash; los atributos style="" (barras de las pantallas de ejemplo) se permiten.
      // Astro avisa en el build que 'self' no aplica a style-src-attr: es lo esperado.
      styleDirective: {
        resources: ["'self'", { resource: "'unsafe-inline'", kind: 'attribute' }],
      },
    },
  },
});
