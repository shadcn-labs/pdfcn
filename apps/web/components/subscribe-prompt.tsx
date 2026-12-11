"use client";

import { ArrowUpRightIcon, CheckIcon, Loader2Icon, XIcon } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import {
  GithubIcon,
  ShadcnWeeklyAppIcon,
  XIcon as XBrandIcon,
} from "@/components/icons";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { LINK } from "@/constants/links";
import { UTM_PARAMS } from "@/constants/site";
import { useSubscribePrompt } from "@/hooks/use-subscribe-prompt";
import { trackEvent } from "@/lib/events";
import { subscribeToShadcnWeekly } from "@/lib/subscribe";
import { rememberDismissal } from "@/lib/subscribe-prompt";
import { addQueryParams } from "@/lib/url";

type Status = "idle" | "loading" | "success" | "error";

/**
 * Site-wide, non-modal prompt for Shadcn Weekly. It slides in after a short
 * delay and stays out of the way: subscribing happens inline, reading the first
 * issue is a secondary link, and following/starring are quiet extras. A
 * dismissal hides it for a week.
 */
export const SubscribePrompt = () => {
  const reduceMotion = useReducedMotion();
  const pathname = usePathname();
  const { dismiss, open } = useSubscribePrompt();
  const [email, setEmail] = useState("");
  const [website, setWebsite] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!open) {
      return;
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        dismiss();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [dismiss, open]);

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

    if (!result.ok) {
      setStatus("error");
      setMessage(result.message);
      return;
    }

    setStatus("success");
    setMessage(result.message);
    setEmail("");
    rememberDismissal();
    trackEvent({
      name: "subscribe_weekly",
      properties: { source: "prompt" },
    });
  };

  return (
    <AnimatePresence>
      {open ? (
        <motion.dialog
          open
          aria-labelledby="subscribe-prompt-title"
          aria-describedby="subscribe-prompt-description"
          initial={
            reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.98, y: 24 }
          }
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={
            reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.98, y: 16 }
          }
          transition={
            reduceMotion
              ? { duration: 0.15 }
              : { damping: 30, stiffness: 380, type: "spring" }
          }
          className="bg-popover text-popover-foreground fixed right-4 bottom-4 left-auto z-50 flex max-h-[calc(100dvh-2rem)] w-[calc(100vw-2rem)] flex-col gap-3 overflow-y-auto rounded-2xl border p-4 shadow-xl sm:right-6 sm:bottom-6 sm:w-[22rem] sm:max-h-[calc(100dvh-3rem)] print:hidden"
        >
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <ShadcnWeeklyAppIcon className="size-9 shrink-0" />
              <span className="text-lg font-semibold tracking-tight">
                Shadcn Weekly
              </span>
            </div>
            <button
              type="button"
              aria-label="Dismiss"
              onClick={dismiss}
              className="text-muted-foreground hover:text-foreground hover:bg-muted focus-visible:ring-ring -mt-1 -mr-1 grid size-8 shrink-0 place-items-center rounded-full transition-colors outline-none focus-visible:ring-2"
            >
              <XIcon aria-hidden="true" className="size-4" />
            </button>
          </div>

          <div className="flex flex-col gap-1">
            <h2
              id="subscribe-prompt-title"
              className="text-[15px] font-semibold tracking-tight text-balance"
            >
              The best of shadcn, every Monday
            </h2>
            <p
              id="subscribe-prompt-description"
              className="text-muted-foreground text-sm text-pretty"
            >
              News, tutorials, projects, and tools from the ecosystem. Free,
              every Monday, no spam.
            </p>
          </div>

          <Button
            asChild
            variant="link"
            className="text-muted-foreground hover:text-foreground h-auto w-fit gap-1 p-0 px-0 text-xs font-medium hover:no-underline has-[>svg]:px-0"
          >
            <a
              href={addQueryParams(
                LINK.SHADCN_WEEKLY_LATEST_ISSUE,
                UTM_PARAMS.SOURCE
              )}
              target="_blank"
              rel="noreferrer"
            >
              Read the latest issue
              <ArrowUpRightIcon aria-hidden="true" className="size-3" />
            </a>
          </Button>

          {status === "success" ? (
            <output className="bg-muted/60 flex flex-col gap-1 rounded-lg p-3">
              <p className="flex items-center gap-1.5 text-sm font-medium">
                <CheckIcon aria-hidden="true" className="text-primary size-4" />
                Check your inbox
              </p>
              <p className="text-muted-foreground text-sm">{message}</p>
            </output>
          ) : (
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
              <div className="border-border bg-background focus-within:border-ring focus-within:ring-ring/50 flex items-center gap-1 rounded-lg border p-1 transition-[color,box-shadow] focus-within:ring-[3px]">
                <Input
                  type="email"
                  name="email"
                  required
                  maxLength={254}
                  autoComplete="email"
                  inputMode="email"
                  placeholder="you@example.com"
                  aria-label="Email address"
                  aria-invalid={status === "error"}
                  disabled={status === "loading"}
                  value={email}
                  className="h-8 border-0 bg-transparent px-2 shadow-none focus-visible:ring-0 dark:bg-transparent"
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
                  size="sm"
                  disabled={status === "loading"}
                  className="shrink-0"
                >
                  {status === "loading" ? (
                    <>
                      <Loader2Icon
                        aria-hidden="true"
                        className="animate-spin"
                      />
                      Joining
                    </>
                  ) : (
                    "Subscribe"
                  )}
                </Button>
              </div>
              {status === "error" && message ? (
                <p role="alert" className="text-destructive text-xs">
                  {message}
                </p>
              ) : null}
            </form>
          )}

          <div className="flex gap-2">
            <Button
              asChild
              size="sm"
              variant="outline"
              className="flex-1 justify-center"
            >
              <a
                href={addQueryParams(LINK.X_SHADCN_LABS, UTM_PARAMS.SOURCE)}
                target="_blank"
                rel="noreferrer"
                aria-label="Follow Shadcn Labs on X"
              >
                <XBrandIcon className="size-3.5" />
                Follow
              </a>
            </Button>
            <Button
              asChild
              size="sm"
              variant="outline"
              className="flex-1 justify-center"
            >
              <a
                href={addQueryParams(LINK.GITHUB, UTM_PARAMS.SOURCE)}
                target="_blank"
                rel="noreferrer"
                aria-label="Star pdfcn on GitHub"
              >
                <GithubIcon className="size-3.5" />
                Star
              </a>
            </Button>
          </div>
        </motion.dialog>
      ) : null}
    </AnimatePresence>
  );
};
