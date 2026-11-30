"use client";

import { motion } from "framer-motion";
import { Eyebrow } from "@/components/ui/eyebrow";
import { SplitHeadline } from "@/components/ui/split-headline";
import { icons } from "@/components/ui/icons";
import { viewportOnce } from "@/lib/motion";
import { whoItsForCards } from "@/data/content";

export function WhoItsFor() {
  return (
    <section
      id="who-its-for"
      className="overflow-x-clip px-5 py-16 sm:px-6 sm:py-20 md:px-10 lg:py-32"
    >
      <div className="mx-auto max-w-4xl text-center">
        <Eyebrow>Who it&apos;s for</Eyebrow>
        <SplitHeadline
          as="h2"
          segments={["Built for professionals", "ready to move forward."]}
          accentSegments={["ready to move forward."]}
          className="mx-auto mt-4 text-heading font-bold"
        />
      </div>

      <div className="mx-auto mt-12 grid max-w-5xl grid-cols-1 gap-5 md:grid-cols-2">
        {whoItsForCards.map((card, index) => {
          const Icon = icons[card.icon];
          return (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewportOnce}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              whileHover={{ y: -4 }}
              className="rounded-card-lg bg-card p-6 shadow-card"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-cobalt-pale text-navy">
                <Icon className="h-5 w-5" />
              </span>
              <h3 className="mt-4 text-base font-semibold text-ink">{card.title}</h3>
              <p className="mt-1.5 text-sm text-ink/60">{card.description}</p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
