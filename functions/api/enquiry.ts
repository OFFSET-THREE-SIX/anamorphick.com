// POST /api/enquiry → email to the studio via Resend.
// Env: RESEND_API_KEY, ENQUIRY_TO (studio inbox), ENQUIRY_FROM (verified sender, e.g. "ANAMORPHICK <studio@anamorphick.com>").
interface Env { RESEND_API_KEY?: string; ENQUIRY_TO?: string; ENQUIRY_FROM?: string }

const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } });
const esc = (s: unknown) => String(s ?? '').slice(0, 5000).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);

export const onRequestPost: PagesFunction<Env> = async ({ request, env }) => {
  let d: Record<string, string>;
  try { d = await request.json(); } catch { return json({ ok: false, reason: 'bad_request' }, 400); }
  if (d.website) return json({ ok: true }); // honeypot
  if (!d.name || !d.email || !d.brief || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(d.email)) return json({ ok: false, reason: 'invalid' }, 422);
  if (!env.RESEND_API_KEY || !env.ENQUIRY_TO || !env.ENQUIRY_FROM) return json({ ok: false, reason: 'not_configured' }, 503);

  const rows = [['Name', d.name], ['Email', d.email], ['Company', d.company], ['Type', d.type], ['Budget', d.budget], ['Date', d.date], ['Language', d.lang]];
  const html = `<table>${rows.map(([k, v]) => `<tr><td><b>${k}</b></td><td>${esc(v)}</td></tr>`).join('')}</table><p>${esc(d.brief).replace(/\n/g, '<br>')}</p>`;
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ from: env.ENQUIRY_FROM, to: [env.ENQUIRY_TO], reply_to: d.email, subject: `Enquiry: ${String(d.type ?? 'Project').slice(0, 60)} — ${String(d.name).slice(0, 80)}`, html }),
  });
  return res.ok ? json({ ok: true }) : json({ ok: false, reason: 'upstream' }, 502);
};
