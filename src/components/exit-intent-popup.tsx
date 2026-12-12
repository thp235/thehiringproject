"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { usePathname } from "next/navigation";
import { PillButton } from "@/components/ui/pill-button";

const STORAGE_KEY = "thp_exit_shown";
const TTL_MS = 30 * 24 * 60 * 60 * 1000; // 30 days

/** Skip the popup on pages where the user is already converting */
const SKIP_PATHS = ["/readiness-score", "/booking"];

export function ExitIntentPopup() {
  const [visible, setVisible] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    if (SKIP_PATHS.some((p) => pathname.startsWith(p))) return;

    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored && Date.now() - parseInt(stored, 10) < TTL_MS) return;
    } catch {
      // localStorage unavailable — skip
      return;
    }

    let armed = false;

    function fire() {
      if (!armed) return;
      setVisible(true);
      document.removeEventListener("mouseleave", onMouseLeave);
      window.removeEventListener("scroll", onScroll);
    }

    // Desktop: mouse exits toward the top of the viewport
    function onMouseLeave(e: MouseEvent) {
      if (e.clientY <= 2) fire();
    }

    // Mobile: user scrolls back toward the top after going down
    let prevY = window.scrollY;
    function onScroll() {
      const y = window.scrollY;
      if (prevY - y > 120 && y < 300) fire();
      prevY = y;
    }

    // Arm after 8 seconds — don't interrupt someone who just landed
    const timer = setTimeout(() => {
      armed = true;
      document.addEventListener("mouseleave", onMouseLeave);
      window.addEventListener("scroll", onScroll, { passive: true });
    }, 8000);

    return () => {
      clearTimeout(timer);
      document.removeEventListener("mouseleave", onMouseLeave);
      window.removeEventListener("scroll", onScroll);
    };
  }, [pathname]);

  function dismiss() {
    setVisible(false);
    try {
      localStorage.setItem(STORAGE_KEY, Date.now().toString());
    } catch {
      // ignore
    }
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="exit-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[200] flex items-center justify-center bg-ink/50 px-5 backdrop-blur-sm"
          onClick={dismiss}
          aria-modal="true"
          role="dialog"
          aria-label="Before you go"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 20 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-md overflow-hidden rounded-card-lg bg-card p-8 shadow-[0_32px_80px_rgba(0,0,0,0.28)] sm:p-10"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close */}
            <button
              type="button"
              onClick={dismiss}
              aria-label="Close"
              className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full text-ink/30 transition-colors hover:bg-ink/5 hover:text-ink"
            >
              <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
                <path d="M3 3l10 10M13 3L3 13" />
              </svg>
            </button>

            {/* Score ring hint */}
            <div className="mb-5 flex items-center gap-3">
              <div className="relative h-14 w-14 shrink-0">
                <svg viewBox="0 0 56 56" className="h-14 w-14 -rotate-90">
                  <circle cx="28" cy="28" r="22" fill="none" stroke="#e6e8ff" strokeWidth="4" />
                  <circle
                    cx="28"
                    cy="28"
                    r="22"
                    fill="none"
                    stroke="#5b5bff"
                    strokeWidth="4"
                    strokeDasharray={`${2 * Math.PI * 22 * 0.42} ${2 * Math.PI * 22}`}
                    strokeLinecap="round"
                  />
                </svg>
                <span className="absolute inset-0 flex items-center justify-center text-xs font-bold text-cobalt">?</span>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-cobalt">Before you go</p>
                <p className="text-sm text-ink/60">Your score is waiting</p>
              </div>
            </div>

            <h2 className="text-2xl font-bold tracking-tightest sm:text-3xl">
              Know exactly where you stand.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink/60">
              Take the 2-minute Job Readiness Score. Get a personalised gap report showing exactly what's holding you back — and a 3-step plan to fix it.
            </p>

            <div className="mt-6 flex flex-col gap-3">
              <Link
                href="/readiness-score"
                onClick={dismiss}
                className="inline-flex w-full items-center justify-center rounded-full bg-navy px-7 py-3.5 text-[0.95rem] font-semibold tracking-tight text-white transition-colors hover:bg-navy-ink"
              >
                Take the quiz — it&apos;s free
              </Link>
              <button
                type="button"
                onClick={() => {
                  dismiss();
                  // Scroll to the resources section for the resume template
                  setTimeout(() => {
                    document.getElementById("resources")?.scrollIntoView({ behavior: "smooth" });
                  }, 100);
                }}
                className="text-center text-sm text-ink/40 underline underline-offset-4 transition-colors hover:text-ink/70"
              >
                No thanks, send me the free resume template
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
