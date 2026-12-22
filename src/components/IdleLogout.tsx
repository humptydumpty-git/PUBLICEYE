"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth";

/**
 * Signs the user out after a period of inactivity (default 5 minutes) with
 * a 60-second warning. Mount this only on the admin / editorial surfaces
 * (Secure Desk) — public reading is never interrupted.
 */
export default function IdleLogout({
  timeoutMs = 5 * 60 * 1000,
  warnBeforeMs = 60 * 1000,
}: {
  timeoutMs?: number;
  warnBeforeMs?: number;
}) {
  const { signOut } = useAuth();
  const router = useRouter();
  const [warning, setWarning] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(0);
  const timersRef = useRef<{ warn: number; end: number; tick?: number } | null>(
    null
  );
  const lastResetRef = useRef(0);

  const clearTimers = useCallback(() => {
    const t = timersRef.current;
    if (!t) return;
    window.clearTimeout(t.warn);
    window.clearTimeout(t.end);
    if (t.tick) window.clearInterval(t.tick);
    timersRef.current = null;
  }, []);

  const expire = useCallback(async () => {
    clearTimers();
    try {
      sessionStorage.setItem("pe-idle-logout", "1");
    } catch {
      /* storage unavailable — redirect still carries the reason */
    }
    await signOut();
    router.replace("/login?reason=idle");
    router.refresh();
  }, [clearTimers, signOut, router]);

  const schedule = useCallback(() => {
    clearTimers();
    const warnAt = Math.max(0, timeoutMs - warnBeforeMs);
    const warn = window.setTimeout(() => {
      setWarning(true);
      setSecondsLeft(Math.round(warnBeforeMs / 1000));
      const tick = window.setInterval(() => {
        setSecondsLeft((s) => Math.max(0, s - 1));
      }, 1000);
      if (timersRef.current) timersRef.current.tick = tick;
    }, warnAt);
    const end = window.setTimeout(expire, timeoutMs);
    timersRef.current = { warn, end };
  }, [timeoutMs, warnBeforeMs, clearTimers, expire]);

  const poke = useCallback(() => {
    const now = Date.now();
    // Throttle: at most one timer reset per second of activity.
    if (now - lastResetRef.current < 1000) return;
    lastResetRef.current = now;
    setWarning(false);
    schedule();
  }, [schedule]);

  useEffect(() => {
    schedule();
    const events: Array<keyof WindowEventMap> = [
      "mousemove",
      "mousedown",
      "keydown",
      "touchstart",
      "scroll",
    ];
    events.forEach((e) => window.addEventListener(e, poke, { passive: true }));
    return () => {
      events.forEach((e) => window.removeEventListener(e, poke));
      clearTimers();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!warning) return null;

  const mm = Math.floor(secondsLeft / 60);
  const ss = String(secondsLeft % 60).padStart(2, "0");

  return (
    <div className="fixed bottom-4 right-4 z-[80] w-80 rounded-2xl border border-black/10 bg-white p-5 shadow-lift">
      <p className="flex items-center gap-2 text-sm font-extrabold text-ink">
        <span aria-hidden>⏱</span> Still there?
      </p>
      <p className="mt-1.5 text-sm text-ink/70">
        For your security you&apos;ll be signed out in{" "}
        <span className="font-bold text-brand">
          {mm}:{ss}
        </span>{" "}
        because the Secure Desk has been idle.
      </p>
      <button
        type="button"
        onClick={poke}
        className="mt-4 w-full rounded-md bg-brand px-4 py-2.5 text-sm font-semibold text-white hover:bg-brand-dark"
      >
        Stay signed in
      </button>
    </div>
  );
}
