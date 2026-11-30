"use client";

import { motion } from "framer-motion";
import {
  viewportOnce,
  wordContainer,
  wordItem,
  wordItemReduced,
} from "@/lib/motion";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";

type SplitHeadlineProps = {
  /** Plain text segments rendered in the display font. */
  segments: string[];
  /** Words rendered in the cobalt Garamond-italic accent style. */
  accentSegments?: string[];
  as?: "h1" | "h2" | "h3";
  className?: string;
};

/**
 * Splits headline text into words and reveals them staggered on enter:
 * opacity 0 / blur(12px) / y 24px -> sharp.
 * Pass accentSegments to render specific words/phrases in italic cobalt.
 */
export function SplitHeadline({
  segments,
  accentSegments = [],
  as = "h2",
  className = "",
}: SplitHeadlineProps) {
  const reduced = usePrefersReducedMotion();
  const Tag = as;
  const variant = reduced ? wordItemReduced : wordItem;

  const words = segments.flatMap((segment) => segment.split(" "));
  const accentSet = new Set(accentSegments.flatMap((s) => s.split(" ")));

  return (
    <Tag className={className}>
      <motion.span
        variants={wordContainer}
        initial="hidden"
        whileInView="show"
        viewport={viewportOnce}
        className="inline"
      >
        {words.map((word, index) => (
          <motion.span
            key={`${word}-${index}`}
            variants={variant}
            className={`inline-block will-change-transform ${
              accentSet.has(word) ? "font-accent text-cobalt" : ""
            }`}
          >
            {word}
            {index < words.length - 1 ? " " : ""}
          </motion.span>
        ))}
      </motion.span>
    </Tag>
  );
}
