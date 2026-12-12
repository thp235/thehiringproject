"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";
import { calendlyUrl } from "@/data/content";

const PHRASES = [
  "drive Uber.",
  "deliver UberEats.",
  "pour lattes at a café.",
  "stack shelves at Woolies.",
  "clean hotel rooms.",
  "wait tables at a pub.",
  "work the 7-Eleven night shift.",
  "fold t-shirts at Kmart.",
];

// Each phrase is fully visible for HOLD_MS, with FADE_MS cross-fade on each side.
const HOLD_MS = 2500;
const FADE_MS = 400;

function RotatingPhrase({ paused }: { paused: boolean }) {
  const reduced = usePrefersReducedMotion();
  const [idx, setIdx] = useState(0);
  const [opacity, setOpacity] = useState(1);

  // Schedule fade-out after the phrase has been visible for HOLD_MS
  useEffect(() => {
    if (reduced || paused || opacity === 0) return;
    const timer = setTimeout(() => setOpacity(0), FADE_MS + HOLD_MS);
    return () => clearTimeout(timer);
  }, [idx, paused, reduced, opacity]);

  // After fade-out completes, advance to next phrase and fade in
  useEffect(() => {
    if (opacity !== 0 || reduced) return;
    const timer = setTimeout(() => {
      setIdx((i) => (i + 1) % PHRASES.length);
      setOpacity(1);
    }, FADE_MS);
    return () => clearTimeout(timer);
  }, [opacity, reduced]);

  return (
    <span
      className="text-cobalt"
      style={{
        opacity: reduced ? 1 : opacity,
        transition: `opacity ${FADE_MS}ms ease-in-out`,
        // Maintains the line height even when empty during phrase change
        display: "inline",
      }}
      aria-live="polite"
      aria-atomic="true"
    >
      {PHRASES[reduced ? 0 : idx]}
    </span>
  );
}

export function Hero() {
  const [paused, setPaused] = useState(false);

  return (
    <section
      id="top"
      className="overflow-x-clip px-5 pb-20 pt-16 sm:px-6 sm:pb-28 sm:pt-20 md:px-10 lg:pb-36 lg:pt-28"
    >
      <div className="mx-auto max-w-4xl">
        {/* ── Headline ─────────────────────────────────────────────────── */}
        <motion.h1
          aria-label="You didn't fly across the world to do a survival job"
          className="text-center font-bold leading-[1.15] tracking-[-0.02em] text-ink sm:text-left"
          style={{ fontSize: "clamp(2.25rem, 6vw, 4.5rem)" }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
        >
          {/* Line 1 — fully static */}
          <span className="block">You didn&apos;t fly across the world</span>

          {/*
            Line 2 — "to" is static; only the phrase after it rotates.
            min-height reserves one line of height so the page does not
            jump during the brief moment the phrase is at opacity 0.
            On very narrow screens the longest phrase may wrap to 2 lines —
            the content itself stretches the container to accommodate it.
          */}
          <span
            className="block"
            style={{ minHeight: "1.15em" }}
            aria-hidden="true"
          >
            to{" "}
            <RotatingPhrase paused={paused} />
          </span>
        </motion.h1>

        {/* ── Subhead ───────────────────────────────────────────────────── */}
        <motion.p
          className="mx-auto mt-6 max-w-[640px] text-center text-base leading-[1.5] text-ink/70 sm:mx-0 sm:text-left sm:text-[1.125rem] lg:text-[1.25rem]"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" }}
        >
          You didn&apos;t change when you moved here. The way Australia sees you
          did. We fix the four things making you invisible — your resume, your
          LinkedIn, your local proof, your referrals — and in 4 to 8 weeks,
          you&apos;re interviewing again.
        </motion.p>

        {/* ── CTAs ──────────────────────────────────────────────────────── */}
        <motion.div
          className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:items-start"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.28, ease: "easeOut" }}
        >
          {/* Primary — cobalt / violet */}
          <a
            href={calendlyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full items-center justify-center rounded-full bg-cobalt px-7 py-3.5 text-[0.95rem] font-semibold tracking-tight text-white transition-colors hover:bg-cobalt-hover sm:w-auto"
          >
            Book my free 30-minute call
          </a>

          {/* Secondary — white bg, cobalt border */}
          <a
            href={calendlyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full items-center justify-center rounded-full border border-cobalt bg-card px-7 py-3.5 text-[0.95rem] font-semibold tracking-tight text-ink transition-colors hover:bg-cobalt-pale sm:w-auto"
          >
            See who stopped being invisible
          </a>
        </motion.div>

        {/* ── Micro-line ────────────────────────────────────────────────── */}
        <motion.p
          className="mt-3 text-center text-[14px] text-ink/40 sm:text-left"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          No pitch. No pressure. If we&apos;re not the right help, we&apos;ll
          tell you.
        </motion.p>

        {/* ── Credibility line ──────────────────────────────────────────── */}
        <motion.p
          className="mt-12 text-center text-[16px] leading-relaxed text-ink/60 sm:text-left"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.55 }}
        >
          200+ people who used to be stuck exactly where you are now work at
          Telstra, Atlassian, Hilti and Megaport.
        </motion.p>
      </div>
    </section>
  );
}
