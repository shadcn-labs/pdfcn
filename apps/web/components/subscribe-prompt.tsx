"use client";

import {
  ArrowLeftIcon,
  CheckIcon,
  ChevronRightIcon,
  Loader2Icon,
  XIcon,
} from "lucide-react";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import type { Variants } from "motion/react";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useHotkeys } from "react-hotkeys-hook";

import {
  GithubIcon,
  ShadcnWeeklyAppIcon,
  XIcon as XBrandIcon,
} from "@/components/icons";
import { LogoMark } from "@/components/logo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { LINK } from "@/constants/links";
import { SITE, UTM_PARAMS } from "@/constants/site";
import { useSubscribePrompt } from "@/hooks/use-subscribe-prompt";
import { trackEvent } from "@/lib/events";
import { subscribeToShadcnWeekly } from "@/lib/subscribe";
import { rememberDismissal } from "@/lib/subscribe-prompt";
import { addQueryParams } from "@/lib/url";
import { cn } from "@/lib/utils";

type Status = "idle" | "loading" | "success" | "error";

/** Shadcn Weekly's brand blue, from its app icon. */
const weeklyCta =
  "border-0 bg-linear-to-b from-[#41a4ff] to-[#0082fb] text-white shadow-sm hover:brightness-110 focus-visible:ring-[#0082fb]/40";

const cornerButton =
  "text-muted-foreground hover:text-foreground hover:bg-muted focus-visible:ring-ring absolute top-3 z-10 grid size-8 place-items-center rounded-full transition-colors outline-none focus-visible:ring-2";

const easeOut = [0.23, 1, 0.32, 1] as const;

/*
 * The views slide in the direction of travel (`custom`: 1 forward, -1 back).
 * `x`, `y` and `scale` (not a `transform` string) so MotionConfig's
 * reducedMotion="user" can turn the movement off.
 */
const slide: Variants = {
  center: {
    filter: "blur(0px)",
    opacity: 1,
    transition: { duration: 0.28, ease: easeOut },
    x: 0,
  },
  enter: (direction: number) => ({
    filter: "blur(2px)",
    opacity: 0,
    x: direction * 40,
  }),
  exit: (direction: number) => ({
    filter: "blur(2px)",
    opacity: 0,
    transition: { duration: 0.15, ease: easeOut },
    x: direction * -40,
  }),
};

/*
 * The confirmation replaces the form and its focused Subscribe button, so it
 * takes focus itself, unless the visitor has moved on to something else on
 * the page while the request was pending.
 */
const focusOnMount = (node: HTMLElement | null) => {
  const active = document.activeElement;
  if (
    node &&
    (active === document.body || node.closest("dialog")?.contains(active))
  ) {
    node.focus({ preventScroll: true });
  }
};

/**
 * Site-wide, non-modal "Liking pdfcn so far?" prompt. The main view asks for
 * a star and a follow, with a Shadcn Weekly card that slides the prompt to a
 * signup view. Only the close button or Escape on the main view dismisses it,
 * which hides it for a week.
 */
export const SubscribePrompt = () => {
  const pathname = usePathname();
  const { dismiss, open } = useSubscribePrompt();
  const [view, setView] = useState<"main" | "weekly">("main");
  const [direction, setDirection] = useState(1);
  const weeklyCard = useRef<HTMLButtonElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  /*
   * The card animates to the height of the views wrapper instead of jumping.
   * The leaving view is taken out of the flow while it exits (popLayout), so
   * the wrapper is always as tall as the current view.
   */
  const [views, setViews] = useState<HTMLDivElement | null>(null);
  const [viewHeight, setViewHeight] = useState<number | "auto">("auto");

  useEffect(() => {
    if (!views) {
      return;
    }
    const observer = new ResizeObserver(([entry]) => {
      if (entry) {
        setViewHeight(entry.borderBoxSize[0]?.blockSize ?? "auto");
      }
    });
    observer.observe(views);
    return () => observer.disconnect();
  }, [views]);
  const [email, setEmail] = useState("");
  const [website, setWebsite] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  const showWeekly = () => {
    setDirection(1);
    setView("weekly");
  };

  const showMain = () => {
    // stay on the signup while it is sending, so its confirmation is seen
    if (status === "loading") {
      return;
    }
    setDirection(-1);
    setView("main");
    // focus returns to the card that opened the signup (also when Motion reuses it mid-exit)
    requestAnimationFrame(() =>
      weeklyCard.current?.focus({ preventScroll: true })
    );
    if (status === "error") {
      setStatus("idle");
      setMessage("");
    }
  };

  /*
   * Escape goes back from the signup view, and dismisses from the main view.
   * Only while the visitor is in the prompt (or nowhere in particular): an
   * Escape meant for a search box or a menu elsewhere leaves it alone.
   */
  useHotkeys(
    "esc",
    (event) => {
      const active = document.activeElement;
      const elsewhere =
        active && active !== document.body && !dialog.current?.contains(active);
      if (event.defaultPrevented || elsewhere) {
        return;
      }
      if (view === "weekly") {
        showMain();
      } else {
        dismiss();
      }
    },
    { enableOnFormTags: true, enabled: open },
    [view, status, dismiss]
  );

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const value = email.trim();

    if (!value) {
      setStatus("error");
      setMessage("Enter your email address.");
      return;
    }

    setStatus("loading");
    setMessage("");

    const result = await subscribeToShadcnWeekly({
      email: value,
      page: pathname,
      website,
    });

    setStatus(result.ok ? "success" : "error");
    setMessage(result.message);

    if (result.ok) {
      setEmail("");
      rememberDismissal();
      trackEvent({
        name: "subscribe_weekly",
        properties: { source: "prompt" },
      });
    }
  };

  const main = (
    <div className="flex flex-col gap-3 p-4">
      <LogoMark aria-hidden="true" className="size-6" />

      <div className="flex flex-col gap-1">
        <h2
          id="subscribe-prompt-title"
          className="text-[17px] font-semibold tracking-tight text-balance"
        >
          Liking {SITE.NAME} so far?
        </h2>
        <p
          id="subscribe-prompt-description"
          className="text-muted-foreground text-sm text-pretty"
        >
          Star the repo and follow Shadcn Labs on X for new components and
          releases.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-2">
        <Button asChild className="justify-center">
          <a
            href={addQueryParams(LINK.GITHUB, UTM_PARAMS.SOURCE)}
            target="_blank"
            rel="noreferrer"
            aria-label={`Star ${SITE.NAME} on GitHub`}
          >
            <GithubIcon aria-hidden="true" className="size-4" />
            Star
          </a>
        </Button>
        <Button asChild variant="outline" className="justify-center">
          <a
            href={addQueryParams(LINK.X_SHADCN_LABS, UTM_PARAMS.SOURCE)}
            target="_blank"
            rel="noreferrer"
            aria-label="Follow Shadcn Labs on X"
          >
            <XBrandIcon aria-hidden="true" className="size-3.5" />
            Follow
          </a>
        </Button>
      </div>

      <button
        type="button"
        ref={weeklyCard}
        onClick={showWeekly}
        className={cn(
          weeklyCta,
          "flex w-full items-center gap-3 rounded-xl p-1.5 pr-2.5 text-left transition-[filter,scale] duration-150 ease-out outline-none focus-visible:ring-[3px] active:scale-[0.97]"
        )}
      >
        <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-white/15">
          <ShadcnWeeklyAppIcon className="size-6 rounded-md ring-1 ring-white/30" />
        </span>
        <span className="flex min-w-0 flex-1 flex-col">
          <span className="text-[15px] leading-tight font-semibold">
            Get Shadcn Weekly
          </span>
          <span className="text-[13px] leading-snug text-white/80">
            The best of shadcn, every Monday
          </span>
        </span>
        <ChevronRightIcon aria-hidden="true" className="size-4 shrink-0" />
      </button>
    </div>
  );

  const latestIssueUrl = addQueryParams(
    LINK.SHADCN_WEEKLY_LATEST_ISSUE,
    UTM_PARAMS.SOURCE
  );

  const weekly = (
    <div className="flex flex-col gap-3 p-4">
      <div className="flex h-6 items-center justify-center gap-2">
        <ShadcnWeeklyAppIcon className="size-5 shrink-0" />
        <span className="text-sm font-semibold tracking-tight">
          Shadcn Weekly
        </span>
      </div>

      {status === "success" ? (
        <>
          <span className="grid size-13 place-items-center self-center rounded-full bg-[#0082fb]/10 text-[#0082fb]">
            <CheckIcon
              aria-hidden="true"
              className="size-6"
              strokeWidth={2.5}
            />
          </span>
          <output className="flex flex-col gap-1 text-center">
            <h2
              ref={focusOnMount}
              id="subscribe-prompt-title"
              tabIndex={-1}
              className="text-[17px] font-semibold tracking-tight text-balance outline-none"
            >
              Thanks for subscribing!
            </h2>
            <span
              id="subscribe-prompt-description"
              className="text-muted-foreground text-sm text-balance"
            >
              We&apos;ve sent you an email to{" "}
              <strong className="text-foreground font-medium">
                confirm your address
              </strong>
              . If you don&apos;t see it, check your spam.
            </span>
          </output>
          <Button asChild variant="outline" className="w-full">
            <a href={latestIssueUrl} target="_blank" rel="noreferrer">
              Read the latest issue
            </a>
          </Button>
        </>
      ) : (
        <>
          <div className="flex flex-col gap-1">
            <h2
              id="subscribe-prompt-title"
              className="text-[17px] font-semibold tracking-tight text-balance"
            >
              The best of shadcn, every Monday
            </h2>
            <p
              id="subscribe-prompt-description"
              className="text-muted-foreground text-sm text-pretty"
            >
              News, tutorials and tools from the ecosystem. See the{" "}
              <a
                href={latestIssueUrl}
                target="_blank"
                rel="noreferrer"
                className="font-medium underline underline-offset-4"
              >
                latest issue
              </a>
              .
            </p>
          </div>
          <form className="flex flex-col gap-2" onSubmit={handleSubmit}>
            <input
              type="text"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="hidden"
              value={website}
              onChange={(event) => setWebsite(event.target.value)}
            />
            <Input
              type="email"
              name="email"
              required
              maxLength={254}
              autoComplete="email"
              inputMode="email"
              placeholder="you@example.com"
              aria-label="Email address for Shadcn Weekly"
              aria-invalid={status === "error"}
              disabled={status === "loading"}
              value={email}
              className="h-9"
              autoFocus
              // the browser's own validation blocked the submit: outline the field in red too
              onInvalid={() => {
                setStatus("error");
                setMessage("");
              }}
              onChange={(event) => {
                setEmail(event.target.value);
                if (status === "error") {
                  setStatus("idle");
                  setMessage("");
                }
              }}
            />
            <Button
              type="submit"
              disabled={status === "loading"}
              className={cn(weeklyCta, "w-full")}
            >
              {status === "loading" ? (
                <>
                  <Loader2Icon aria-hidden="true" className="animate-spin" />
                  Subscribing
                </>
              ) : (
                "Subscribe"
              )}
            </Button>
            {status === "error" && message ? (
              <p
                role="alert"
                className="text-destructive -mt-1 text-center text-xs"
              >
                {message}
              </p>
            ) : (
              <p className="text-muted-foreground -mt-1 text-center text-xs">
                Free, no spam, unsubscribe anytime.
              </p>
            )}
          </form>
        </>
      )}
    </div>
  );

  return (
    // reduced motion: Motion skips the movement and keeps the fades
    <MotionConfig reducedMotion="user">
      <AnimatePresence>
        {open ? (
          <motion.dialog
            ref={dialog}
            open
            aria-labelledby="subscribe-prompt-title"
            aria-describedby="subscribe-prompt-description"
            initial={{ opacity: 0, scale: 0.98, y: 24 }}
            animate={{
              opacity: 1,
              scale: 1,
              transition: { duration: 0.35, ease: [0.32, 0.72, 0, 1] },
              y: 0,
            }}
            exit={{
              opacity: 0,
              scale: 0.98,
              transition: { duration: 0.2, ease: easeOut },
              y: 16,
            }}
            className="bg-popover text-popover-foreground fixed right-4 bottom-4 left-auto z-50 m-0 max-h-[calc(100dvh-2rem)] w-[calc(100vw-2rem)] overflow-x-hidden overflow-y-auto rounded-2xl border p-0 shadow-xl sm:right-6 sm:bottom-6 sm:w-[22rem] sm:max-h-[calc(100dvh-3rem)] print:hidden"
          >
            {view === "weekly" ? (
              <button
                type="button"
                aria-label="Back"
                onClick={showMain}
                disabled={status === "loading"}
                className={cn(cornerButton, "left-3 disabled:opacity-50")}
              >
                <ArrowLeftIcon aria-hidden="true" className="size-4" />
              </button>
            ) : null}
            <button
              type="button"
              aria-label="Dismiss"
              onClick={dismiss}
              className={cn(cornerButton, "right-3")}
            >
              <XIcon aria-hidden="true" className="size-4" />
            </button>

            <motion.div
              className="overflow-hidden"
              initial={false}
              animate={{ height: viewHeight }}
              transition={{ duration: 0.28, ease: easeOut }}
            >
              <div ref={setViews} className="relative">
                <AnimatePresence
                  initial={false}
                  mode="popLayout"
                  custom={direction}
                >
                  <motion.div
                    key={view}
                    custom={direction}
                    variants={slide}
                    initial="enter"
                    animate="center"
                    exit="exit"
                  >
                    {view === "main" ? main : weekly}
                  </motion.div>
                </AnimatePresence>
              </div>
            </motion.div>
          </motion.dialog>
        ) : null}
      </AnimatePresence>
    </MotionConfig>
  );
};
