"use client";

import { motion } from "framer-motion";
import { PillButton } from "@/components/ui/pill-button";
import { viewportOnce } from "@/lib/motion";
import { calendlyUrl } from "@/data/content";

export function SplitCards() {
  return (
    <section className="overflow-x-clip px-5 py-16 sm:px-6 sm:py-20 md:px-10 lg:py-32">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={viewportOnce}
        transition={{ duration: 0.6 }}
        className="mx-auto max-w-4xl overflow-hidden rounded-card-lg bg-navy p-10 text-center text-white sm:p-16 lg:p-20"
      >
        <p className="text-sm font-semibold uppercase tracking-widest text-white/50">
          Ready to get started?
        </p>
        <h3 className="mt-5 text-3xl font-bold tracking-tightest sm:text-4xl lg:text-5xl">
          Talk to an expert in your field
        </h3>
        <p className="mx-auto mt-5 max-w-lg text-base text-white/70 sm:text-lg">
          Book a free consultation call with a coach who understands your
          industry, your goals, and what it takes to get hired in Australia.
        </p>
        <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <PillButton href={calendlyUrl} variant="white">
            Book a free consultation
          </PillButton>
          <PillButton href="#stories" variant="secondary" className="border-white/20 text-white hover:border-white/40">
            Read success stories
          </PillButton>
        </div>
      </motion.div>
    </section>
  );
}
