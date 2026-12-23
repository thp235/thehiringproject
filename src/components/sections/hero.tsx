"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";
import { calendlyUrl } from "@/data/content";
import dynamic from "next/dynamic";

const ResumeCyclone = dynamic(
  () => import("@/components/animations/resume-cyclone").then((m) => ({ default: m.ResumeCyclone })),
  { ssr: false, loading: () => null }
);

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

const HOLD_MS = 2500;
const FADE_MS = 400;

function RotatingPhrase({ paused }: { paused: boolean }) {
  const reduced = usePrefersReducedMotion();
  const [idx, setIdx] = useState(0);
  const [opacity, setOpacity] = useState(1);

  useEffect(() => {
    if (reduced || paused || opacity === 0) return;
    const timer = setTimeout(() => setOpacity(0), FADE_MS + HOLD_MS);
    return () => clearTimeout(timer);
  }, [idx, paused, reduced, opacity]);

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
      className="text-[#8080ff]"
      style={{
        opacity: reduced ? 1 : opacity,
        transition: `opacity ${FADE_MS}ms ease-in-out`,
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
      className="relative overflow-x-clip bg-[#0f1e45] px-5 pb-16 pt-16 sm:px-6 sm:pb-24 sm:pt-20 md:px-10 lg:pb-28 lg:pt-28"
    >
      <div className="mx-auto max-w-7xl">
        <div className="relative lg:grid lg:grid-cols-2 lg:items-center lg:gap-10">

          {/* ── Text column ─────────────────────────────────────────────── */}
          <div className="relative z-10">
            <motion.h1
              aria-label="You didn't fly across the world to do a survival job"
              className="text-center font-bold leading-[1.15] tracking-[-0.02em] text-white sm:text-left"
              style={{ fontSize: "clamp(2.25rem, 5vw, 4rem)" }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              onMouseEnter={() => setPaused(true)}
              onMouseLeave={() => setPaused(false)}
              onFocus={() => setPaused(true)}
              onBlur={() => setPaused(false)}
            >
              <span className="block">You didn&apos;t fly across the world</span>
              <span className="block" style={{ minHeight: "1.15em" }} aria-hidden="true">
                to{" "}
                <RotatingPhrase paused={paused} />
              </span>
            </motion.h1>

            <motion.p
              className="mx-auto mt-6 max-w-[600px] text-center text-base leading-[1.6] text-white/65 sm:mx-0 sm:text-left sm:text-[1.1rem] lg:text-[1.2rem]"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" }}
            >
              You didn&apos;t change when you moved here. The way Australia sees you
              did. We fix the four things making you invisible — your resume, your
              LinkedIn, your local proof, your referrals — and in 4 to 8 weeks,
              you&apos;re interviewing again.
            </motion.p>

            <motion.div
              className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:items-start"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.28, ease: "easeOut" }}
            >
              <a
                href={calendlyUrl}
                className="inline-flex w-full items-center justify-center rounded-full bg-cobalt px-7 py-3.5 text-[0.95rem] font-semibold tracking-tight text-white transition-colors hover:bg-cobalt-hover sm:w-auto"
              >
                Book my free 30-minute call
              </a>
              <a
                href={calendlyUrl}
                className="inline-flex w-full items-center justify-center rounded-full border border-white/25 bg-white/8 px-7 py-3.5 text-[0.95rem] font-semibold tracking-tight text-white backdrop-blur-sm transition-colors hover:bg-white/15 sm:w-auto"
              >
                See who stopped being invisible
              </a>
            </motion.div>

            <motion.p
              className="mt-3 text-center text-[14px] text-white/35 sm:text-left"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              No pitch. No pressure. If we&apos;re not the right help, we&apos;ll
              tell you.
            </motion.p>

            <motion.p
              className="mt-10 text-center text-[15px] leading-relaxed text-white/50 sm:text-left"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.55 }}
            >
              200+ people who used to be stuck exactly where you are now work at
              Telstra, Atlassian, Hilti and Megaport.
            </motion.p>
          </div>

          {/* ── Cyclone column ──────────────────────────────────────────── */}
          <motion.div
            className="relative mt-10 h-[340px] overflow-hidden rounded-2xl sm:h-[420px] lg:mt-0 lg:h-[600px] lg:rounded-3xl"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
          >
            {/* Subtle inner glow */}
            <div className="pointer-events-none absolute inset-0 rounded-[inherit] bg-gradient-to-br from-cobalt/10 via-transparent to-navy/60" />
            <ResumeCyclone className="absolute inset-0 h-full w-full" />
          </motion.div>

        </div>
      </div>
    </section>
  );
}
