"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { viewportOnce } from "@/lib/motion";

const PILLARS = [
  { label: "Position", pct: 60, color: "#5b5bff" },
  { label: "Prove", pct: 40, color: "#0ea5e9" },
  { label: "Reach", pct: 25, color: "#8b5cf6" },
  { label: "Convert", pct: 70, color: "#10b981" },
];

export function QuizCtaBanner() {
  return (
    <section className="overflow-x-clip px-5 py-16 sm:px-6 sm:py-20 md:px-10 lg:py-24">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={viewportOnce}
        transition={{ duration: 0.6 }}
        className="mx-auto max-w-5xl overflow-hidden rounded-card-lg bg-navy"
      >
        <div className="grid gap-0 lg:grid-cols-2">
          {/* Left — copy */}
          <div className="flex flex-col justify-center px-8 py-12 sm:px-12 lg:py-16">
            <span className="inline-block rounded-full bg-cobalt/20 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-cobalt-pale">
              Free · 2 minutes
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tightest text-white sm:text-4xl lg:text-[2.6rem]">
              What&apos;s your Job Readiness Score?
            </h2>
            <p className="mt-4 max-w-sm text-base leading-relaxed text-white/60">
              10 questions. Find out exactly what&apos;s holding you back — and get a personalised plan to fix it.
            </p>

            <div className="mt-8">
              <Link
                href="/readiness-score"
                className="inline-flex items-center gap-2 rounded-full bg-cobalt px-8 py-4 text-sm font-semibold text-white transition-colors hover:bg-cobalt-hover"
              >
                Take the free quiz
                <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
                  <path d="M3 8h10M9 4l4 4-4 4" />
                </svg>
              </Link>
            </div>

            <p className="mt-4 text-xs text-white/30">
              No sign-up required. Results in 2 minutes.
            </p>
          </div>

          {/* Right — score preview card */}
          <div className="flex items-center justify-center bg-white/5 px-8 py-10 sm:px-12 lg:py-16">
            <div className="w-full max-w-xs rounded-card bg-white/10 p-6 backdrop-blur-sm">
              {/* Score ring */}
              <div className="mb-6 flex items-center gap-4">
                <div className="relative h-20 w-20 shrink-0">
                  <svg viewBox="0 0 80 80" className="h-20 w-20 -rotate-90">
                    <circle cx="40" cy="40" r="32" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="6" />
                    <motion.circle
                      cx="40"
                      cy="40"
                      r="32"
                      fill="none"
                      stroke="#5b5bff"
                      strokeWidth="6"
                      strokeLinecap="round"
                      initial={{ strokeDasharray: `0 ${2 * Math.PI * 32}` }}
                      whileInView={{
                        strokeDasharray: `${2 * Math.PI * 32 * 0.42} ${2 * Math.PI * 32}`,
                      }}
                      viewport={viewportOnce}
                      transition={{ duration: 1.2, ease: "easeOut", delay: 0.3 }}
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-xl font-bold text-white">42</span>
                    <span className="text-[9px] font-semibold text-white/40">/100</span>
                  </div>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-white/40">
                    Example result
                  </p>
                  <p className="mt-0.5 text-lg font-bold text-white">Getting There</p>
                  <p className="text-xs text-white/50">Weakest area: Reach</p>
                </div>
              </div>

              {/* Pillar bars */}
              <div className="flex flex-col gap-3">
                {PILLARS.map((p, i) => (
                  <div key={p.label}>
                    <div className="mb-1 flex justify-between text-xs">
                      <span className="font-medium text-white/70">{p.label}</span>
                      <span className="font-semibold" style={{ color: p.color }}>
                        {p.pct}%
                      </span>
                    </div>
                    <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
                      <motion.div
                        className="h-full rounded-full"
                        style={{ backgroundColor: p.color }}
                        initial={{ width: 0 }}
                        whileInView={{ width: `${p.pct}%` }}
                        viewport={viewportOnce}
                        transition={{ duration: 0.8, delay: 0.4 + i * 0.1, ease: "easeOut" }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <p className="mt-4 text-center text-[10px] italic text-white/25">
                Illustrative example
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
