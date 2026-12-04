import { Resend } from "resend";
import { contact, site } from "@/content/site";
import { HONEYPOT_FIELD, validateContact, type ContactResponse } from "@/lib/contact";

/**
 * POST /api/contact: the contact form, sent through Resend.
 *
 * Plain Request → Response with no Next.js imports, so it runs in two places:
 * - On Cloudflare, `worker.ts` calls it directly, before Next.js is involved.
 * - Under `next dev` / `next start`, src/app/api/contact/route.ts calls it.
 *
 * Config (Worker secrets/vars, or .dev.vars locally; see .dev.vars.example):
 *   RESEND_API_KEY  required
 *   CONTACT_FROM    sender, defaults to "msadat.dev <hi@msadat.dev>" (needs msadat.dev verified in Resend)
 *   CONTACT_TO      recipient, defaults to site.email (hi@msadat.dev)
 * Binding: CONTACT_RATE_LIMITER (wrangler.jsonc) caps sends per visitor IP.
 */

type RateLimiter = { limit(options: { key: string }): Promise<{ success: boolean }> };

export type ContactEnv = {
  RESEND_API_KEY?: string;
  CONTACT_FROM?: string;
  CONTACT_TO?: string;
  CONTACT_RATE_LIMITER?: RateLimiter;
};

// The site's own address. Resend only sends from it once msadat.dev is verified there;
// until then sends fail with a "domain is not verified" error in the Worker logs.
const DEFAULT_FROM = `${site.domain} <${site.email}>`;
const MAX_BODY_BYTES = 20_000;

export async function handleContact(request: Request, env: ContactEnv): Promise<Response> {
  // The form posts with fetch and asks for JSON. Without JavaScript it is a plain HTML form post.
  const wantsJson = request.headers.get("accept")?.includes("application/json") ?? false;
  const failed = `${contact.form.failed} ${site.email}.`;

  const reply = (status: number, body: ContactResponse) => {
    if (wantsJson) return Response.json(body, { status });
    if (body.ok) return Response.redirect(new URL("/contact/thanks", request.url).toString(), 303);
    return new Response(`${body.error ?? failed}\n\nGo back to fix it, or email ${site.email}.`, {
      status,
      headers: { "Content-Type": "text/plain; charset=utf-8" },
    });
  };

  if (request.method !== "POST") {
    return new Response("Method Not Allowed", { status: 405, headers: { Allow: "POST" } });
  }

  // Only accept posts from this site's own pages.
  const origin = request.headers.get("origin");
  if (origin && origin !== new URL(request.url).origin) {
    return reply(403, { ok: false, error: failed });
  }

  if (Number(request.headers.get("content-length") ?? 0) > MAX_BODY_BYTES) {
    return reply(413, { ok: false, error: contact.form.errors.messageLong });
  }

  let raw: Record<string, unknown>;
  try {
    const isJson = request.headers.get("content-type")?.includes("application/json");
    const parsed: unknown = isJson
      ? await request.json()
      : Object.fromEntries(await request.formData());
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) throw new Error("bad body");
    raw = parsed as Record<string, unknown>;
  } catch {
    return reply(400, { ok: false, error: failed });
  }

  // Honeypot filled: a bot. Pretend it worked and send nothing.
  const trap = raw[HONEYPOT_FIELD];
  if (typeof trap === "string" && trap.trim() !== "") return reply(200, { ok: true });

  const result = validateContact(raw);
  if (!result.ok) {
    return reply(400, { ok: false, error: contact.form.errors.checkFields, errors: result.errors });
  }

  if (env.CONTACT_RATE_LIMITER) {
    const ip = request.headers.get("cf-connecting-ip") ?? "unknown";
    const { success } = await env.CONTACT_RATE_LIMITER.limit({ key: ip });
    if (!success) return reply(429, { ok: false, error: contact.form.errors.tooMany });
  }

  if (!env.RESEND_API_KEY) {
    console.error("[contact] RESEND_API_KEY is not set");
    return reply(503, {
      ok: false,
      error: `${contact.form.errors.notConfigured} Email me at ${site.email}.`,
    });
  }

  const { name, email, message } = result.data;
  try {
    const { error } = await new Resend(env.RESEND_API_KEY).emails.send({
      from: env.CONTACT_FROM || DEFAULT_FROM,
      to: env.CONTACT_TO || site.email,
      replyTo: email,
      subject: `New message from ${name}`,
      text: `${message}\n\n${name}\n${email}\n\nSent from the contact form on ${site.domain}. Reply to this email to answer ${name}.`,
    });
    if (error) {
      console.error("[contact] Resend rejected the email:", error.name, error.message);
      return reply(502, { ok: false, error: failed });
    }
  } catch (error) {
    console.error("[contact] Could not reach Resend:", error);
    return reply(502, { ok: false, error: failed });
  }

  return reply(200, { ok: true });
}
