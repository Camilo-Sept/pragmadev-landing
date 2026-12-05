# BACKLOG — Landing de PragmaDev

Ordenado por importancia: lo de arriba va primero. Cada tarea se termina y se prueba por separado.
Fuente de verdad: PRD.md (v2, 1 dic 2026). Si algo nuevo aparece, se anota aquí en su lugar y no se construye fuera de sprint.

## En curso

- Sprint 8: aviso de privacidad (12), SEO e imagen para compartir (18) publicados. Responsable: Ernesto Hernández Vázquez, Ciudad Juárez (2 dic 2026).
- Sprint 9: revisión final (19). Velocidad en celular: 99–100 en Lighthouse, la parte más grande aparece en 1.4 s (antes 3.1 s; el párrafo de la portada ya no espera la animación). Pruebas 1, 2, 4–10 del PRD pasan en automático; la 3 (correo directo a ventas@) depende de la tarea 10. Esperando tu prueba en celular.

## Por hacer

### Rediseño (PRD v2)

### Contacto
10. **Envío por correo**: función serverless + Resend + anti-spam; llega a ventas@pragmadev.com.mx.
    - ✅ Dominio en Resend con registros en Cloudflare (DKIM `resend._domainkey`, CNAME `send` y `rsend`, todo DNS only; recepción apagada para no tocar el correo de GoDaddy).
    - ✅ Función `functions/api/contacto.ts`: valida, trampa para bots, tiempo mínimo, solo acepta envíos de nuestra página; "Responder" contesta al cliente si dejó correo. Si falla, abre el correo de la persona (plan B).
    - ✅ Llave `RESEND_API_KEY` como secreto en Cloudflare Pages. Prueba real desde pragmadev.com.mx el 3 dic 2026: Resend la marca enviada a ventas@. Falta que confirmes que llegó a la bandeja (revisar spam).

### Ilustraciones de pantallas (antes "demos"; marcadas "Ejemplo", datos ficticios)

### Cierre
19. **Revisión final** en celular y velocidad (menos de 3 s) y las 10 pruebas del PRD.
20. **Mudar a Cloudflare Pages y conectar pragmadev.com.mx** (decidido 1 dic 2026: Cloudflare Pages gratis por uso comercial). Dominio en GoDaddy (cuenta de Ernesto). Cuidar los registros de correo (MX) al mover los DNS.
    - ✅ Proyecto en Cloudflare Pages conectado al repo (rama main, Astro, NODE_VERSION=22): https://pragmadev-landing.pages.dev (con noindex).
    - ✅ Zona pragmadev.com.mx agregada (plan Free). Registros del correo de GoDaddy importados y en "DNS only": MX → mail (107.180.112.172), SPF, DMARC, autodiscover, cpanel/webdisk/whm.
    - ✅ Nameservers cambiados en GoDaddy (2 dic 2026).
    - ✅ pragmadev.com.mx conectado a Pages; www redirige con una regla de Cloudflare.
    - ✅ Proyecto viejo de Vercel borrado (3 dic 2026).
    - ✅ Proyecto nuevo de Pages `pragmadev-web` conectado a PragmaDevMX/pragmadev-landing (el viejo `pragmadev-landing` seguía ligado a Camilo-Sept y ya no publicaba solo). pragmadev.com.mx y www pasados al nuevo, llave propia de Resend (`landing-pragmadev`); formulario probado desde pragmadev.com.mx (3 dic 2026).
    - ⏳ Borrar el proyecto viejo `pragmadev-landing` de Pages y la llave `pagina-pragmadev` de Resend cuando confirmes que todo va bien.

### Seguridad (después de la auditoría del 5 dic 2026)
38. **Regla de Rate Limiting en el WAF de Cloudflare para /api/contacto** (el límite por IP del código es solo de mejor esfuerzo, por datacenter).
39. **Desactivar la ofuscación de correos (Scrape Shield)** en Cloudflare para pragmadev.com.mx.

---------------------------------------- 🚩 **MVP** ----------------------------------------
_Hasta aquí la landing ya sirve: se publica y se pone a trabajar con prospectos reales._

### Después del MVP
37. **Perfil de Empresa en Google** y **Search Console** (ver docs/SEO.md). Lo hacen Iván y Ernesto; Claude guía.
    - ✅ Search Console: propiedad de dominio pragmadev.com.mx verificada por DNS (TXT en Cloudflare, no borrarlo), cuenta ivan.orpineda.dev@gmail.com. Sitemap enviado y portada en cola de indexación (3 dic 2026).
    - ⏳ Agregar a Ernesto como propietario en Search Console (Ajustes → Usuarios y permisos).
    - ⏳ Perfil de Empresa en Google (Maps).
34. **Agendar citas en línea** (citas de Google Calendar u otra opción gratuita) enlazado desde el formulario.
21. Medir visitas y clics a WhatsApp/formulario (analítica respetuosa de la privacidad).
22. Pasar el formulario a **n8n** (correo + WhatsApp + registro en hoja). Primer proyecto de aprendizaje de n8n.
23. Agente de IA en WhatsApp para preguntas frecuentes y agendar la llamada de diagnóstico.
25. Versión en inglés y oferta para Estados Unidos.

### Reemplazadas por el PRD v2
- 9. Formulario de 3 campos → pasa a la tarea 28 (portada con formulario).

## Terminado

- Seguridad y ajustes tras la auditoría (5 dic 2026): `/api/contacto` exige Origin de nuestra página (localhost solo en pruebas locales), tiempo mínimo obligatorio, solo JSON de hasta 10 KB (413/415), campos de una línea, servicio contra la lista blanca, Resend con tiempo límite de 8 s (si falla responde 502 y la página usa el plan B) y límite de 5 envíos por IP cada 10 min con la Cache API (mejor esfuerzo). Cabeceras de seguridad en `_headers` (HSTS, nosniff, Referrer-Policy, Permissions-Policy, X-Frame-Options, CSP de marcos/base/objetos/formularios) y CSP con hashes de Astro en cada página; noindex también en las vistas previas `*.pragmadev-web.pages.dev`. Página 404 con noindex y botones a inicio y WhatsApp. Enlaces al aviso de privacidad con barra final (`trailingSlash: 'always'`), igual que la canónica y el sitemap.
- Pantallas de ejemplo (14, 16, 17): sección "Así se ven los sistemas que hacemos" con inventario, control de visitas y dashboard de ventas, datos ficticios y etiqueta de ejemplo (1 dic 2026).
- Sprint 8: aviso de privacidad conforme a la LFPDPPP 2025 (12, falta nombre legal y domicilio), SEO según Google Search Central: título local, canónica, sitemap, robots, datos estructurados ProfessionalService y FAQPage, imagen para compartir, noindex en la URL de prueba (18). Guía en docs/SEO.md.
- Sprint 7: sección de experiencia con 6 proyectos reales sin nombres (35), Nosotros reescrito con logo animado y las 6 razones con íconos, preguntas frecuentes con horario y datos estructurados para Google (33), menú con Experiencia y Preguntas, horario en el pie. "T.I." con puntos.
- Sprint 6: servicios en tarjetas con pantallas animadas (31), problemas sin tachado (32), animaciones con GSAP: entrada de portada, tarjetas y pasos al hacer scroll, línea de Cómo trabajamos (36, nueva). Skills nuevas: gsap-animaciones y animaciones-emil. Las pantallas de flujo n8n (13) y punto de venta (15) quedaron dentro de las tarjetas de servicios. Ajuste tras tu prueba: animaciones más lentas y logo de "Nosotros" con cuadritos animados que entran a la P.
- Sprint 5: portada con formulario por WhatsApp o correo (28), menú con submenú (29), dos botones flotantes con texto (30).
- PRD v2 y backlog del rediseño aprobados (1 dic 2026).
- Sprint 4: diseño del rediseño aprobado en el canvas (página "Rediseño (dic 2026)"): portada "El departamento de TI de tu negocio" con formulario, menú con submenú, servicios con pantallas animadas, experiencia, cómo trabajamos y por qué nosotros con íconos, preguntas frecuentes, dos botones flotantes con texto (26 y 27). Las respuestas de las preguntas frecuentes se redactan al construir la tarea 33.
- PRD v1 aprobado (29 nov 2026). Backlog aprobado (29 nov 2026).
- Sprint 1: skills de diseño (frontend-design + taste-skill), logo para web en `brand/`, tres propuestas de hero y dirección "D · La mezcla". Canvas: https://claude.ai/artifact/Svp6ZAcW7YeG8qwH1i7v3X
- Sprint 2: proyecto Astro, portada + menú + botón flotante, sección de servicios. https://pragmadev-landing.vercel.app
- Sprint 3: ¿Te suena?, Cómo trabajamos, Quiénes somos.
- Tarea 11: botones de WhatsApp al 656 826 2112; teléfono y correo en el pie (1 dic 2026).
- Dominio pragmadev.com.mx y correo ventas@pragmadev.com.mx confirmados (1 dic 2026).
