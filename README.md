# PragmaDev — Landing

Página pública de PragmaDev. Ver `PRD.md` (qué se construye) y `BACKLOG.md` (en qué vamos).
`brand/` tiene el logo limpio (PNG transparentes) y favicons.

## Correr en tu computadora

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # genera dist/
```

Variables (ver `.env.example`): `PUBLIC_WHATSAPP_NUMBER` y `PUBLIC_COTIZADOR_URL`.

## Hospedaje: Cloudflare Pages

- Repo: github.com/PragmaDevMX/pragmadev-landing (organización de PragmaDev; Iván y Ernesto son dueños). Proyecto de Pages: `pragmadev-web` (https://pragmadev-web.pages.dev). Cada cambio en `main` se publica solo.
- Build command: `npm run build` · Output directory: `dist` · Variable `NODE_VERSION=22`.
- `public/_headers`: noindex para `*.pages.dev`, cabeceras de seguridad y caché larga de `/_astro/*`. La CSP de scripts y estilos la genera Astro (`security.csp` en `astro.config.mjs`) y solo existe en el build: pruébala con `npm run build` y `npx wrangler pages dev dist`.
- `public/_redirects`: `www` → `pragmadev.com.mx`.

## Dónde está cada cosa

- `src/pages/index.astro`: la página, arma las secciones.
- `src/components/`: Header, Hero (portada con mosaico), Servicios, WhatsAppFab (botón flotante).
- `src/data/site.ts`: textos de servicios, correo, enlaces de WhatsApp.
- `src/styles/global.css`: colores, tipografías y el botón de WhatsApp.
