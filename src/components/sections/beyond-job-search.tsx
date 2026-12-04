"use client";

import { motion } from "framer-motion";
import { Eyebrow } from "@/components/ui/eyebrow";
import { SplitHeadline } from "@/components/ui/split-headline";
import { icons } from "@/components/ui/icons";
import { viewportOnce } from "@/lib/motion";
import { beyondJobSearch } from "@/data/content";

export function BeyondJobSearch() {
  return (
    <section className="overflow-x-clip px-5 py-16 sm:px-6 sm:py-20 md:px-10 lg:py-32">
      <div className="mx-auto max-w-3xl text-center">
        <Eyebrow>{beyondJobSearch.eyebrow}</Eyebrow>
        <SplitHeadline
          as="h2"
          segments={["We don't just help you get hired.", "We help you build a", "better life."]}
          accentSegments={["better life."]}
          className="mx-auto mt-4 text-heading font-bold"
        />
        <p className="mx-auto mt-5 max-w-xl text-base text-ink/70">{beyondJobSearch.intro}</p>
      </div>

      <div className="mx-auto mt-12 grid max-w-5xl grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
        {beyondJobSearch.items.map((item, index) => {
          const Icon = icons[item.icon];
          return (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewportOnce}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="rounded-card-lg bg-card p-6 shadow-card"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-cobalt-pale text-navy">
                <Icon className="h-5 w-5" />
              </span>
              <h3 className="mt-4 text-base font-semibold text-ink">{item.title}</h3>
              <p className="mt-1.5 text-sm text-ink/60">{item.description}</p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
