"use client";

import { motion } from "framer-motion";
import { Eyebrow } from "@/components/ui/eyebrow";
import { SplitHeadline } from "@/components/ui/split-headline";
import { viewportOnce } from "@/lib/motion";
import { whatWeBelieve } from "@/data/content";

export function WhatWeBelieve() {
  return (
    <section className="overflow-x-clip px-5 py-16 sm:px-6 sm:py-20 md:px-10 lg:py-24">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={viewportOnce}
        transition={{ duration: 0.6 }}
        className="mx-auto max-w-2xl text-center"
      >
        <Eyebrow>{whatWeBelieve.eyebrow}</Eyebrow>
        <SplitHeadline
          as="h2"
          segments={["Honesty first.", "Always."]}
          accentSegments={["Always."]}
          className="mx-auto mt-4 text-heading font-bold"
        />
        <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-ink/70">
          {whatWeBelieve.body}
        </p>
      </motion.div>
    </section>
  );
}
