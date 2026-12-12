/** Shared timing/persistence rules for the site-wide Shadcn Weekly prompt. */

export const SUBSCRIBE_PROMPT_DELAY_MS = 15_000;
export const SUBSCRIBE_PROMPT_DISMISSED_KEY =
  "pdfcn:subscribe-prompt-dismissed";
export const SUBSCRIBE_PROMPT_DISMISS_MS = 7 * 24 * 60 * 60 * 1000;

/**
 * True when the prompt was dismissed within the last week. Kept pure so the
 * dismissal window is easy to reason about without a DOM.
 */
export const wasRecentlyDismissed = (
  dismissedAt: number | null | undefined,
  now: number = Date.now()
): boolean =>
  typeof dismissedAt === "number" &&
  Number.isFinite(dismissedAt) &&
  now >= dismissedAt &&
  now - dismissedAt < SUBSCRIBE_PROMPT_DISMISS_MS;

/** Reads the stored dismissal timestamp, guarding against storage/SSR throwups. */
export const readDismissedAt = (): number | null => {
  try {
    const raw = localStorage.getItem(SUBSCRIBE_PROMPT_DISMISSED_KEY);
    if (raw === null) {
      return null;
    }
    const at = Number(raw);
    return Number.isFinite(at) ? at : null;
  } catch {
    return null;
  }
};

/** Remembers a dismissal for a week; safe during SSR and private browsing. */
export const rememberDismissal = (): void => {
  try {
    localStorage.setItem(SUBSCRIBE_PROMPT_DISMISSED_KEY, String(Date.now()));
  } catch {
    // Storage can be unavailable; the prompt still closes for this visit.
  }
};
