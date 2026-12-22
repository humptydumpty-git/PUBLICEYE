"use client";

import { useState } from "react";

type Variant = "banner" | "card";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function NewsletterForm({
  variant = "banner",
}: {
  variant?: Variant;
}) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "done" | "error">("idle");

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!EMAIL_RE.test(email)) {
      setStatus("error");
      return;
    }
    // Prototype: no backend yet — Supabase capture is the next step.
    setStatus("done");
  }

  if (status === "done") {
    return (
      <p className="text-sm font-semibold text-white/90">
        ✓ You&apos;re in! Check your inbox for a confirmation link.
      </p>
    );
  }

  const input =
    "min-h-11 w-full rounded-md border border-white/20 bg-white/10 px-4 py-2.5 text-base text-white outline-none placeholder:text-white/60 focus:border-white sm:text-sm";
  const button =
    "flex min-h-11 items-center justify-center rounded-md bg-white px-5 py-2.5 text-sm font-semibold text-brand hover:bg-white/90";

  if (variant === "card") {
    return (
      <form onSubmit={onSubmit} noValidate className="mt-4">
        <div className="flex flex-col gap-2 sm:flex-row">
          <input
            type="email"
            required
            inputMode="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@email.com"
            aria-label="Email address"
            className={input}
          />
          <button type="submit" className="flex min-h-11 shrink-0 items-center justify-center rounded-md bg-brand px-4 py-2.5 text-sm font-semibold text-white hover:bg-brand-dark">
            Subscribe
          </button>
        </div>
        {status === "error" && (
          <p className="mt-2 text-xs text-white/70">
            Please enter a valid email address.
          </p>
        )}
      </form>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="mx-auto mt-5 flex max-w-md flex-col gap-2 sm:flex-row"
    >
          <input
            type="email"
            required
            inputMode="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@email.com"
            aria-label="Email address"
            className={input}
          />
          <button type="submit" className={button}>
            Subscribe
          </button>
    </form>
  );
}
