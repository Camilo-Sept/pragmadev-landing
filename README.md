# PragmaDev — Landing

Página pública de PragmaDev. Ver `PRD.md` (qué se construye) y `BACKLOG.md` (en qué vamos).
`brand/` tiene el logo limpio (PNG transparentes) y favicons.

## Correr en tu computadora

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # genera dist/
```

Variables (ver `.env.example`): `PUBLIC_WHATSAPP_NUMBER` y `PUBLIC_COTIZADOR_URL`. En Vercel se ponen en
Settings → Environment Variables.

## Dónde está cada cosa

- `src/pages/index.astro`: la página, arma las secciones.
- `src/components/`: Header, Hero (portada con mosaico), Servicios, WhatsAppFab (botón flotante).
- `src/data/site.ts`: textos de servicios, correo, enlaces de WhatsApp.
- `src/styles/global.css`: colores, tipografías y el botón de WhatsApp.
