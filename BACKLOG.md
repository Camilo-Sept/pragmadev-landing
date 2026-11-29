# BACKLOG — Landing de PragmaDev

Ordenado por importancia: lo de arriba va primero. Cada tarea se termina y se prueba por separado.
Fuente de verdad: PRD.md. Si algo nuevo aparece, se anota aquí en su lugar y no se construye fuera de sprint.

## En curso

- Sprint 2: tareas 4, 5 y 6 construidas; falta publicar en Vercel y que las pruebes.

## Por hacer

### Base y dirección visual
4. **Proyecto base y despliegue de prueba**: estructura del sitio, colores y tipografías de la dirección elegida,
   publicado en una URL de prueba de Vercel. _Pruebas:_ abres la URL en tu celular.

### Contenido principal
5. **Hero + menú** (logo, mensaje principal, botones "Contáctanos" y WhatsApp, enlace discreto "Acceso equipo").
6. **Servicios**: las 4 líneas (Desarrollo · Automatización e IA · Soporte · Equipo e infraestructura).
6b. **Sección ¿Te suena?**: 6 problemas que se tachan y su solución, con botón "Cuéntanos el tuyo por WhatsApp".
7. **Cómo trabajamos**: problema → diagnóstico sin costo → propuesta → entregas por etapas.
8. **Quiénes somos**: equipo de ingenieros, +20 años, sectores, sin fotos ni nombres.

### Contacto (lo que trae clientes)
9. **Formulario**: 3 campos, validación (correo **o** teléfono), sin doble envío, no pierde lo escrito si falla.
10. **Envío por correo**: función serverless + servicio de correo + protección anti-spam; llega a
    contacto@pragmadev.com (o el correo de prueba mientras Ernesto lo confirma).
11. **Botones de WhatsApp** con mensaje prellenado ("Quiero una cita" / "Quiero cotizar"), botón verde en el menú y botón flotante; número configurable.
12. **Aviso de privacidad**: borrador para que lo revisen, publicado y enlazado desde el formulario.

### Demos (todas con etiqueta "Demo · datos de ejemplo")
13. **Demo n8n: facturas que se capturan solas** (correo → IA lee RFC/monto/fecha → Excel → resumen semanal), flujo animado.
14. **Demo inventario.**
15. **Demo punto de venta.**
16. **Demo control de visitas a planta.**
17. **Demo dashboard de restaurante.**

### Cierre
18. **Pie de página + SEO básico**: título, descripción, imagen para compartir en WhatsApp/Facebook, favicon.
19. **Revisión final en celular y velocidad** (menos de 3 s con datos móviles) y las 9 pruebas del PRD.
20. **Conectar el dominio pragmadev.com** (con Ernesto) y publicar.

---------------------------------------- 🚩 **MVP** ----------------------------------------
_Hasta aquí la landing ya sirve: se publica y se pone a trabajar con prospectos reales._

### Después del MVP
21. Medir visitas y clics a WhatsApp/formulario (analítica respetuosa de la privacidad).
22. Pasar el formulario a **n8n** (correo + WhatsApp + registro en hoja). Primer proyecto de aprendizaje de n8n.
23. Agente de IA en WhatsApp para preguntas frecuentes y agendar la llamada de diagnóstico.
24. Casos de clientes reales (con permiso) conforme existan.
25. Versión en inglés y oferta para Estados Unidos.

## Terminado

- PRD aprobado (29 nov 2026).
- Backlog aprobado (29 nov 2026).
- Sprint 1, tarea 1: skills de diseño buscadas con find-skills. Se usan frontend-design + taste-skill (adaptada); Impeccable descartada porque descarga un binario.
- Sprint 1, tarea 2: logo para web en `brand/` (isotipo transparente, logo horizontal reconstruido con Syncopate Bold, favicons). Pendiente: original en vector.
- Sprint 1, tarea 3: tres propuestas de hero y **dirección aprobada: "D · La mezcla"** (portada con mosaico de servicios, sección ¿Te suena? con 6 problemas, demo n8n de facturas, WhatsApp muy visible con botón flotante). Canvas: https://claude.ai/artifact/Svp6ZAcW7YeG8qwH1i7v3X
