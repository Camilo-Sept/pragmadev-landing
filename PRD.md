# PRD — Landing de PragmaDev

**Versión:** 1 (borrador para aprobación) · **Fecha:** 29 nov 2026 · **Dueños:** Camilo y Ernesto

## Para qué existe

Que un dueño o encargado de un negocio llegue a la página, entienda en segundos que **PragmaDev resuelve la
tecnología de su negocio** y nos deje sus datos o nos escriba por WhatsApp. Es la puerta de entrada pública; el
cotizador es una aplicación aparte para el equipo.

## Para quién

- **Cliente principal:** negocios chicos y medianos (restaurantes, tiendas, consultorios, distribuidoras).
- **Cliente secundario:** empresas medianas e industriales (maquiladoras, logística).
- **Zona:** base en Ciudad Juárez, Chih.; atendemos todo México a distancia.

## Qué puede hacer cada usuario

**Visitante (público general)**
- Entender qué hacemos: Desarrollo a la medida · Automatización e IA · Soporte técnico · Equipo e infraestructura
  (laptops, desktops, redes, CCTV).
- Ver 5 demos visuales, marcadas como **"Demo"**: automatización n8n de facturas que se capturan solas (flujo animado; cambió el 29 nov, antes era prospectos por WhatsApp),
  inventario, control de visitas a planta, dashboard de restaurante y punto de venta.
- Leer quiénes somos (sin fotos ni nombres): "un equipo de ingenieros con más de 20 años resolviendo tecnología
  para empresas", experiencia en sectores como logística e industria, y cómo trabajamos:
  cuéntanos tu problema → diagnóstico sin costo → propuesta clara → entregas por etapas.
- Dejar sus datos en un formulario de 3 campos: nombre, correo **o** teléfono, qué necesita (opciones + texto
  opcional).
- Escribirnos directo por WhatsApp con mensaje prellenado ("Quiero una cita" / "Quiero cotizar"). El botón de WhatsApp es el elemento más visible de la página: botón principal en la portada, botón en el menú y botón flotante.
- Ver una sección "¿Te suena?" con problemas comunes de negocio y su solución.
- Leer el aviso de privacidad.

**Equipo PragmaDev**
- Recibir cada formulario por correo (ventas@pragmadev.com.mx).
- Entrar al cotizador desde un enlace discreto "Acceso equipo" que lleva a `app.pragmadev.com.mx` (u otro subdominio).

## Casos incómodos y sus reglas

| Caso | Qué pasa |
|---|---|
| Formulario sin correo ni teléfono | No se envía; se pide al menos uno, con mensaje claro |
| Correo o teléfono con formato inválido | Se marca el campo y se explica qué falta |
| Falla el envío del correo | El visitante ve un error amable y el botón de WhatsApp como alternativa; no se pierde lo que escribió |
| Bots o spam | Protección invisible (campo trampa / límite por IP); sin captchas molestos |
| Alguien da doble clic en Enviar | Se envía una sola vez |
| Aún no existe el número de WhatsApp Business | El botón usa un número configurable; hasta tenerlo, se oculta o usa un número temporal que ustedes decidan |
| Visitante en celular | Todo funciona y se ve bien en móvil (la mayoría llegará así) |
| Alguien cree que una demo es un cliente real | Cada demo dice "Demo" y "con datos de ejemplo" a la vista |
| El cotizador está caído | No afecta a la landing; el enlace simplemente abre el cotizador |

## Estilo

- Habla de **tú**, cercano y claro, sin palabrería corporativa.
- Fondo **azul noche** (`#03173A`) con acentos azul (`#0464E9`), cian y verde (`#10E36A`) del logo.
- Nada genérico de IA: diseño con intención y creatividad, como de un estudio con criterio. Se harán 2–3
  propuestas de la parte de arriba para elegir dirección antes de construir la página completa.

## Por ahora no

- Versión en inglés y venta formal a clientes en Estados Unidos (requiere resolver facturación en USD, contratos y
  temas fiscales).
- Agente de IA en WhatsApp (fase 2: primero aprender qué preguntan los clientes reales).
- Pasar el formulario a n8n (fase 2: primer proyecto de aprendizaje de n8n).
- Casos de clientes reales (se agregan con permiso cuando existan).
- Fotos o nombres del equipo.
- Blog, tienda en línea, precios publicados, chat en vivo.
- Mostrar cualquier sistema, código o dato de empleadores actuales o anteriores.

## Cómo sé que está lista

1. Abro la página en mi celular y en la computadora y se ve bien en ambos.
2. En menos de 10 segundos alguien que no nos conoce puede decir qué hace PragmaDev.
3. Lleno el formulario con datos de prueba y me llega el correo con todo lo que escribí.
4. Intento enviar el formulario sin correo ni teléfono y no me deja, con un mensaje claro.
5. El botón de WhatsApp abre el chat con el mensaje ya escrito.
6. Las 5 demos se ven, se entienden y dicen "Demo".
7. "Acceso equipo" me lleva al login del cotizador.
8. El aviso de privacidad está publicado y enlazado desde el formulario.
9. La página carga rápido (menos de 3 s en celular con datos móviles).

## Pendientes de confirmar

- ~~Correo y dominio~~: confirmados el 1 dic 2026 (ventas@pragmadev.com.mx, pragmadev.com.mx). Falta acceso al DNS del dominio.
- ~~Número de WhatsApp~~: 656 826 2112 (1 dic 2026).
- Subdominio del cotizador.
- Logo en vector o PNG transparente (si no hay, se limpian los JPG actuales).

## Notas técnicas (propuesta)

Sitio estático, rápido y barato de hospedar (Vercel, igual que el cotizador). El formulario usa una función
serverless que manda el correo con un servicio de envío (p. ej. Resend). El cotizador sigue en su propio repo y
despliegue.

## Ideas para el cotizador (van a su propio backlog, no a este proyecto)

- Módulo de **clientes** con PDFs e historial de trabajos (mini CRM).
- Módulo de **proveedores** con PDFs e historial.
- **Catálogo de productos con fotos** (laptops, desktops, redes, CCTV) con costo de proveedor + margen, para
  agregarlos a cotizaciones.
- Cotizar en **3 clicks** por paquetes; reglas comerciales en "Ajustes avanzados".
- Límite de intentos de login, `noindex` y recuperación de contraseña.
- Revisar que las horas técnicas no reciban riesgo/comisión/descuento IA por estar en el subtotal único.
