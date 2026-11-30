"use client";

import { motion } from "framer-motion";
import { SplitHeadline } from "@/components/ui/split-headline";
import { viewportOnce } from "@/lib/motion";
import { differentiators } from "@/data/content";

export function WhatMakesUsDifferent() {
  return (
    <section className="overflow-x-clip px-5 py-16 sm:px-6 sm:py-20 md:px-10 lg:py-32">
      <div className="mx-auto max-w-4xl text-center">
        <SplitHeadline
          as="h2"
          segments={["Beyond", "job listings."]}
          accentSegments={["job listings."]}
          className="mx-auto text-heading font-bold"
        />
      </div>

      <div className="mx-auto mt-12 grid max-w-5xl grid-cols-1 gap-5 md:grid-cols-3">
        {differentiators.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewportOnce}
            transition={{ duration: 0.5, delay: index * 0.08 }}
            className="rounded-card-lg bg-card p-6 text-center shadow-card"
          >
            <h3 className="text-base font-semibold text-ink">{item.title}</h3>
            <p className="mt-2 text-sm text-ink/60">{item.description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
