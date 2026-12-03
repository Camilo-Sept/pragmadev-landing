// Cloudflare Pages Function: POST /api/contacto
// Recibe el formulario de la portada y lo manda por correo a ventas@ usando Resend.
// La llave de Resend vive en Cloudflare (Pages → Settings → Variables and secrets → RESEND_API_KEY),
// nunca en el repositorio.

interface Env {
  RESEND_API_KEY?: string;
  CONTACT_TO?: string; // opcional: a quién llega (por defecto ventas@)
}

const TO = 'ventas@pragmadev.com.mx';
const FROM = 'Página PragmaDev <web@pragmadev.com.mx>';
const ALLOWED_HOSTS = /^(pragmadev\.com\.mx|www\.pragmadev\.com\.mx|[a-z0-9-]+\.pragmadev-landing\.pages\.dev|pragmadev-landing\.pages\.dev|localhost(:\d+)?)$/;

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' } });

const clean = (v: unknown, max: number) => String(v ?? '').replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '').trim().slice(0, max);
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c] as string);
const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
const isPhone = (v: string) => v.replace(/\D/g, '').length >= 10 && v.replace(/\D/g, '').length <= 15;

export const onRequestPost = async ({ request, env }: { request: Request; env: Env }) => {
  // Solo aceptamos envíos que vienen de nuestra propia página.
  const origin = request.headers.get('origin');
  if (origin) {
    try { if (!ALLOWED_HOSTS.test(new URL(origin).host)) return json({ ok: false, error: 'origen' }, 403); }
    catch { return json({ ok: false, error: 'origen' }, 403); }
  }

  let data: Record<string, unknown>;
  try { data = await request.json(); } catch { return json({ ok: false, error: 'formato' }, 400); }

  // Trampa para bots: campo oculto que una persona nunca llena. Respondemos "ok" para no darles pistas.
  if (clean(data.sitio_web, 200)) return json({ ok: true });
  // Un humano tarda más de 3 segundos en llenar el formulario.
  const ms = Number(data.ms);
  if (Number.isFinite(ms) && ms < 3000) return json({ ok: true });

  const nombre = clean(data.nombre, 80);
  const contacto = clean(data.contacto, 120);
  const empresa = clean(data.empresa, 120);
  const servicio = clean(data.servicio, 120) || 'Sin especificar';
  const mensaje = clean(data.mensaje, 2000);

  if (!nombre) return json({ ok: false, error: 'nombre' }, 422);
  if (!contacto || !(isEmail(contacto) || isPhone(contacto))) return json({ ok: false, error: 'contacto' }, 422);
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

  const r = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  if (!r.ok) {
    console.log('resend error', r.status, (await r.text()).slice(0, 300));
    return json({ ok: false, error: 'envio' }, 502);
  }
  return json({ ok: true });
};
