// POST /api/subscribe → Kit (ConvertKit) v4. Adds the subscriber to a form and tags interests.
// Env (Cloudflare Pages → Settings → Variables): KIT_API_KEY, KIT_FORM_ID,
// optional KIT_TAG_FILMS, KIT_TAG_PRINTS, KIT_TAG_GEAR, KIT_TAG_STUDIO, KIT_TAG_JA.
interface Env { KIT_API_KEY?: string; KIT_FORM_ID?: string; [k: string]: string | undefined }

const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } });
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const onRequestPost: PagesFunction<Env> = async ({ request, env }) => {
  let data: { email?: string; interests?: string[]; lang?: string; website?: string };
  try { data = await request.json(); } catch { return json({ ok: false, reason: 'bad_request' }, 400); }
  if (data.website) return json({ ok: true }); // honeypot
  const email = String(data.email ?? '').trim().toLowerCase();
  if (!EMAIL.test(email) || email.length > 254) return json({ ok: false, reason: 'invalid_email' }, 422);
  if (!env.KIT_API_KEY || !env.KIT_FORM_ID) return json({ ok: false, reason: 'not_configured' }, 503);

  const kit = (path: string, body: unknown) => fetch(`https://api.kit.com/v4${path}`, {
    method: 'POST', headers: { 'Content-Type': 'application/json', 'X-Kit-Api-Key': env.KIT_API_KEY! }, body: JSON.stringify(body),
  });
  const lang = data.lang === 'ja' ? 'ja' : 'en';
  const created = await kit('/subscribers', { email_address: email, fields: { language: lang } });
  if (!created.ok && created.status !== 409) return json({ ok: false, reason: 'upstream' }, 502);
  const added = await kit(`/forms/${env.KIT_FORM_ID}/subscribers`, { email_address: email });
  if (!added.ok) return json({ ok: false, reason: 'upstream' }, 502);

  const tags = [...(data.interests ?? []), ...(lang === 'ja' ? ['ja'] : [])]
    .map((i) => env[`KIT_TAG_${String(i).toUpperCase()}`])
    .filter(Boolean) as string[];
  await Promise.all(tags.map((id) => kit(`/tags/${id}/subscribers`, { email_address: email })));
  return json({ ok: true });
};
