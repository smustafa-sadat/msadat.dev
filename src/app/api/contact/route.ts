import { getCloudflareContext } from "@opennextjs/cloudflare";
import { handleContact, type ContactEnv } from "@/lib/contact-handler";

/**
 * /api/contact under `next dev` and `next start`.
 * On Cloudflare this route is never reached: worker.ts answers /api/contact first.
 * The logic lives in src/lib/contact-handler.ts.
 */
export function POST(request: Request) {
  let bindings: ContactEnv = {};
  try {
    // In `next dev`, initOpenNextCloudflareForDev() exposes .dev.vars and bindings here.
    bindings = getCloudflareContext().env as unknown as ContactEnv;
  } catch {
    // Plain Node (`next start`): no Cloudflare context.
  }

  return handleContact(request, {
    RESEND_API_KEY: bindings.RESEND_API_KEY || process.env.RESEND_API_KEY,
    CONTACT_FROM: bindings.CONTACT_FROM || process.env.CONTACT_FROM,
    CONTACT_TO: bindings.CONTACT_TO || process.env.CONTACT_TO,
    CONTACT_RATE_LIMITER: bindings.CONTACT_RATE_LIMITER,
  });
}
