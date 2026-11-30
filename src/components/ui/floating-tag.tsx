"use client";

import { motion } from "framer-motion";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";

type FloatingTagProps = {
  children: React.ReactNode;
  tone?: "navy" | "cobalt";
  className?: string;
  delay?: number;
  duration?: number;
};

/** Small pill tag that pops in with a spring, then bobs gently forever. */
export function FloatingTag({
  children,
  tone = "navy",
  className = "",
  delay = 0,
  duration = 5,
}: FloatingTagProps) {
  const reduced = usePrefersReducedMotion();
  const toneClasses =
    tone === "navy" ? "bg-navy text-white" : "bg-cobalt text-white";

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ type: "spring", stiffness: 260, damping: 20, delay }}
      className={`relative ${className}`}
    >
      <motion.div
        animate={reduced ? undefined : { y: [0, -6, 0] }}
        transition={
          reduced
            ? undefined
            : { duration, repeat: Infinity, ease: "easeInOut", delay }
        }
        className={`flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold shadow-card ${toneClasses}`}
      >
        {children}
        <span
          aria-hidden
          className={`absolute -bottom-1 left-6 h-2 w-2 rotate-45 ${
            tone === "navy" ? "bg-navy" : "bg-cobalt"
          }`}
        />
      </motion.div>
    </motion.div>
  );
}
