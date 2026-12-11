import { ROUTES } from "@/constants/routes";

/**
 * All Shadcn Labs sites share one Kit form. Kit credentials live on
 * shadcnweekly.com; the browser posts to the same-origin proxy in
 * `app/api/subscribe/route.ts`, which forwards server-side. A direct
 * cross-origin call would need CORS preflight to survive the apex-to-www
 * redirect and per-deployment allowlist entries, so it is avoided here.
 */
const SUBSCRIBE_API_URL = ROUTES.SUBSCRIBE;

export const SUBSCRIBE_SOURCE = "pdfcn";

export interface SubscribeResult {
  message: string;
  ok: boolean;
}

interface SubscribeInput {
  email: string;
  page?: string;
  website?: string;
}

interface SubscribeResponse {
  message?: string;
}

/**
 * Subscribes an email through the central Shadcn Weekly API. The optional
 * `website` field is a honeypot; bots that fill it get a successful-looking
 * response without touching Kit.
 */
export const subscribeToShadcnWeekly = async ({
  email,
  page,
  website,
}: SubscribeInput): Promise<SubscribeResult> => {
  try {
    const response = await fetch(SUBSCRIBE_API_URL, {
      body: JSON.stringify({
        email,
        page,
        source: SUBSCRIBE_SOURCE,
        website,
      }),
      headers: { "Content-Type": "application/json" },
      method: "POST",
    });
    const result = (await response
      .json()
      .catch(() => null)) as SubscribeResponse | null;

    return {
      message: result?.message ?? "Something went wrong. Please try again.",
      ok: response.ok,
    };
  } catch {
    return { message: "Network error. Please try again.", ok: false };
  }
};
