# SEO de PragmaDev: qué está hecho y qué sigue

Basado en la guía de Google Search Central (fundamentos de SEO y datos estructurados de empresa local).

## Ya está en la página

- **Título y descripción** pensados para búsquedas reales: "Desarrollo de software, soporte técnico y redes en
  Ciudad Juárez". Cada página tiene los suyos.
- **Un solo `<h1>`** por página y secciones con `<h2>` claros (servicios, experiencia, preguntas).
- **URL canónica** apuntando a `pragmadev.com.mx` (se ajusta sola al conectar el dominio en Vercel).
- **`robots.txt` y `sitemap-index.xml`** generados en cada publicación.
- **Datos estructurados**:
  - `ProfessionalService` (empresa local): nombre, teléfono, correo, Ciudad Juárez, zona de servicio, horario
    lunes a sábado 8:00–18:00 y los 4 servicios.
  - `FAQPage` con las preguntas frecuentes.
- **Imagen para compartir** (`/og.png`, 1200×630) y etiquetas Open Graph: al pegar el link en WhatsApp o Facebook
  sale la tarjeta con logo, título y teléfono.
- **`noindex` en `pragmadev-landing.vercel.app`** (encabezado en `vercel.json`) para que Google no indexe la URL de
  prueba y no compita con el dominio oficial.
- Página rápida (HTML estático), apta para celular, `lang="es-MX"`, textos alternativos en imágenes.

## Lo que más ayuda a que te encuentren en Juárez (lo hacen ustedes)

1. **Perfil de Empresa en Google (Google Business Profile)**: es lo que más pesa en búsquedas locales como "soporte
   técnico Ciudad Juárez" y en Google Maps. Créenlo en https://business.google.com con:
   - Nombre: PragmaDev. Categoría principal: "Empresa de software" o "Servicio de soporte técnico informático";
     secundarias: "Instalador de cámaras de seguridad", "Servicio de redes informáticas".
   - Si no atienden en un local, márquenlo como **empresa de servicio a domicilio** y pongan como zona Ciudad Juárez.
   - Mismo teléfono, horario y sitio web que la página (la consistencia importa).
   - Pidan **reseñas reales** a cada cliente al terminar un trabajo. Nunca reseñas inventadas: Google las elimina y
     puede suspender el perfil.
2. **Google Search Console**, en cuanto `pragmadev.com.mx` esté conectado: verificar el dominio, enviar
   `https://pragmadev.com.mx/sitemap-index.xml` y pedir la indexación de la portada.
3. **Directorios y redes con los mismos datos** (nombre, teléfono, ciudad): Facebook, LinkedIn de la empresa,
   Sección Amarilla, Cylex, etc.
4. **Contenido nuevo** de vez en cuando (más adelante): un caso real con permiso del cliente o una guía como
   "Cómo elegir cámaras para tu negocio" atrae búsquedas.

## Palabras con las que la gente busca (ya están en los textos)

desarrollo de software Ciudad Juárez · sistema de punto de venta · sistema de inventario · automatización de
procesos · soporte técnico Ciudad Juárez · mantenimiento de computadoras · instalación de cámaras de seguridad ·
cableado estructurado · redes para oficina · venta de computadoras.

## Pendiente

- Completar nombre legal y domicilio en el aviso de privacidad.
- Si tienen domicilio fiscal o local que quieran mostrar, agregarlo a los datos estructurados (`streetAddress`,
  `postalCode`); Google lo pide para tener la ficha completa.
