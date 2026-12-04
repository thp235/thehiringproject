"use client";

import { motion } from "framer-motion";
import { Eyebrow } from "@/components/ui/eyebrow";
import { SplitHeadline } from "@/components/ui/split-headline";
import { viewportOnce } from "@/lib/motion";
import { howWeWork } from "@/data/content";

export function HowWeWork() {
  return (
    <section className="overflow-x-clip px-5 py-16 sm:px-6 sm:py-20 md:px-10 lg:py-32">
      <div className="mx-auto max-w-4xl text-center">
        <Eyebrow>{howWeWork.eyebrow}</Eyebrow>
        <SplitHeadline
          as="h2"
          segments={["Personal.", "Practical.", "Honest."]}
          accentSegments={["Honest."]}
          className="mx-auto mt-4 text-heading font-bold"
        />
      </div>

      <div className="mx-auto mt-12 grid max-w-5xl grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {howWeWork.items.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewportOnce}
            transition={{ duration: 0.5, delay: index * 0.08 }}
            className="rounded-card-lg bg-card p-6 shadow-card"
          >
            <h3 className="text-base font-semibold text-ink">{item.title}</h3>
            <p className="mt-2 text-sm text-ink/60">{item.description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
