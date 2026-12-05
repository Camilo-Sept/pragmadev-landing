// Cloudflare Pages Function: POST /api/contacto
// Recibe el formulario de la portada y lo manda por correo a ventas@ usando Resend.
// La llave de Resend vive en Cloudflare (Pages → Settings → Variables and secrets → RESEND_API_KEY),
// nunca en el repositorio.

import { serviceOptions } from '../../src/data/servicios';

interface Env {
  RESEND_API_KEY?: string;
  CONTACT_TO?: string; // opcional: a quién llega (por defecto ventas@)
}

const TO = 'ventas@pragmadev.com.mx';
const FROM = 'Página PragmaDev <web@pragmadev.com.mx>';
const ALLOWED_HOSTS = /^(pragmadev\.com\.mx|www\.pragmadev\.com\.mx|(?:[a-z0-9-]+\.)?pragmadev-web\.pages\.dev)$/;
const LOCAL_HOSTS = /^(localhost|127\.0\.0\.1)$/;
const MAX_BYTES = 10_000;
const MIN_MS = 3000; // un humano tarda más de 3 segundos en llenar el formulario
const LIMIT = 5; // envíos por IP...
const WINDOW_S = 600; // ...cada 10 minutos

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' } });

const clean = (v: unknown, max: number) => String(v ?? '').replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').trim().slice(0, max);
// Para campos de una sola línea (van en el asunto y en la tabla): sin saltos ni tabuladores.
const line = (v: unknown, max: number) => clean(String(v ?? '').replace(/[\r\n\t\u2028\u2029]+/g, ' '), max).replace(/ {2,}/g, ' ');
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c] as string);
const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
const isPhone = (v: string) => v.replace(/\D/g, '').length >= 10 && v.replace(/\D/g, '').length <= 15;

// Solo aceptamos envíos que vienen de nuestra propia página. Sin cabecera Origin no hay envío.
// localhost solo vale si la petición también llega a localhost (pruebas en la computadora).
function originOk(request: Request) {
  const origin = request.headers.get('origin');
  if (!origin) return false;
  try {
    const host = new URL(origin).hostname;
    if (ALLOWED_HOSTS.test(host)) return true;
    return LOCAL_HOSTS.test(host) && LOCAL_HOSTS.test(new URL(request.url).hostname);
  } catch { return false; }
}

// Límite por IP sin base de datos: un contador en la Cache API de Cloudflare (caches.default).
// Es "mejor esfuerzo": la caché es de cada datacenter, así que alguien que cambie de datacenter
// empieza de cero, y Cloudflare puede borrar la entrada antes. Para algo estricto: regla de Rate
// Limiting en el WAF (pendiente en el BACKLOG). Si la caché falla, dejamos pasar.
async function overLimit(request: Request) {
  const ip = request.headers.get('cf-connecting-ip');
  if (!ip) return false;
  try {
    const cache = (caches as unknown as { default: Cache }).default;
    const key = new Request(new URL(`/__limite/contacto/${encodeURIComponent(ip)}`, request.url).href);
    const now = Date.now();
    const prev = (await (await cache.match(key))?.json().catch(() => null)) as { n: number; t: number } | null;
    const entry = prev && now - prev.t < WINDOW_S * 1000 ? { n: prev.n + 1, t: prev.t } : { n: 1, t: now };
    if (entry.n > LIMIT) return true;
    const ttl = Math.max(1, Math.ceil(WINDOW_S - (now - entry.t) / 1000));
    await cache.put(key, new Response(JSON.stringify(entry), { headers: { 'content-type': 'application/json', 'cache-control': `max-age=${ttl}` } }));
    return false;
  } catch { return false; }
}

export const onRequestPost = async ({ request, env }: { request: Request; env: Env }) => {
  if (!originOk(request)) return json({ ok: false, error: 'origen' }, 403);

  // Solo JSON y chico: el formulario completo pesa menos de 3 KB.
  if (!/^application\/json\b/i.test(request.headers.get('content-type') || '')) return json({ ok: false, error: 'formato' }, 415);
  if (Number(request.headers.get('content-length') || 0) > MAX_BYTES) return json({ ok: false, error: 'tamano' }, 413);
  const raw = await request.text();
  if (raw.length > MAX_BYTES) return json({ ok: false, error: 'tamano' }, 413);

  let data: Record<string, unknown>;
  try { data = JSON.parse(raw); } catch { return json({ ok: false, error: 'formato' }, 400); }
  if (!data || typeof data !== 'object' || Array.isArray(data)) return json({ ok: false, error: 'formato' }, 400);

  // Trampa para bots: campo oculto que una persona nunca llena. Respondemos "ok" para no darles pistas.
  if (clean(data.sitio_web, 200)) return json({ ok: true });
  // Tiempo mínimo obligatorio: sin "ms" o muy rápido, también "ok" sin mandar nada.
  const ms = typeof data.ms === 'number' ? data.ms : Number.NaN;
  if (!Number.isFinite(ms) || ms < MIN_MS) return json({ ok: true });

  const nombre = line(data.nombre, 80);
  const contacto = line(data.contacto, 120);
  const empresa = line(data.empresa, 120);
  const pedido = line(data.servicio, 120);
  const servicio = serviceOptions.includes(pedido) ? pedido : 'Sin especificar';
  const mensaje = clean(data.mensaje, 2000);

  if (!nombre) return json({ ok: false, error: 'nombre' }, 422);
  if (!contacto || !(isEmail(contacto) || isPhone(contacto))) return json({ ok: false, error: 'contacto' }, 422);
  if (await overLimit(request)) return json({ ok: false, error: 'limite' }, 429);
  if (!env.RESEND_API_KEY) return json({ ok: false, error: 'config' }, 503);

  const rows: [string, string][] = [
    ['Nombre', nombre],
    ['Empresa', empresa || '—'],
    ['Teléfono o correo', contacto],
    ['Le interesa', servicio],
    ['Mensaje', mensaje || '—'],
  ];
  const text = rows.map(([k, v]) => `${k}: ${v}`).join('\n') + '\n\nEnviado desde el formulario de pragmadev.com.mx';
  const html = `<div style="font-family:Arial,sans-serif;font-size:15px;color:#03173A">
<p style="margin:0 0 12px"><strong>Nueva solicitud desde la página</strong></p>
<table cellpadding="6" style="border-collapse:collapse">${rows
    .map(([k, v]) => `<tr><td style="color:#5A6B8C;vertical-align:top">${esc(k)}</td><td style="white-space:pre-wrap">${esc(v)}</td></tr>`)
    .join('')}</table>
<p style="color:#5A6B8C;font-size:13px;margin-top:16px">Enviado desde el formulario de pragmadev.com.mx</p></div>`;

  const payload: Record<string, unknown> = {
    from: FROM,
    to: [env.CONTACT_TO || TO],
    subject: `Solicitud de ${nombre}: ${servicio}`,
    text,
    html,
  };
  if (isEmail(contacto)) payload.reply_to = contacto; // "Responder" le contesta directo al cliente

  // Si Resend tarda más de 8 s o falla, respondemos 502 y la página usa su plan B (abre el correo de la persona).
  try {
    const r = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(8000),
    });
    if (!r.ok) {
      console.log('resend error', r.status, (await r.text()).slice(0, 300));
      return json({ ok: false, error: 'envio' }, 502);
    }
  } catch (e) {
    console.log('resend sin respuesta', String(e).slice(0, 200));
    return json({ ok: false, error: 'envio' }, 502);
  }
  return json({ ok: true });
};
