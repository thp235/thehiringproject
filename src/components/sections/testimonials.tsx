"use client";

import { motion } from "framer-motion";
import { Eyebrow } from "@/components/ui/eyebrow";
import { SplitHeadline } from "@/components/ui/split-headline";
import { viewportOnce } from "@/lib/motion";
import { testimonials } from "@/data/content";

// Alternate avatar tints so a 6-card grid doesn't look monotone — still
// strictly within the brand's two accent colours, just at different weights.
const avatarTones = [
  "bg-cobalt-pale text-navy",
  "bg-navy text-white",
  "bg-cobalt text-white",
];

export function Testimonials() {
  return (
    <section id="stories" className="overflow-x-clip px-5 py-16 sm:px-6 sm:py-20 md:px-10 lg:py-32">
      <div className="mx-auto max-w-3xl text-center">
        <Eyebrow>Client testimonials</Eyebrow>
        <SplitHeadline
          as="h2"
          segments={["What our clients", "say"]}
          accentSegments={["say"]}
          className="mx-auto mt-4 text-heading font-bold"
        />
        <p className="mx-auto mt-4 max-w-md text-base text-ink/60">
          Talent is everywhere. Positioning is the difference.
        </p>
      </div>

      <div className="mx-auto mt-12 grid max-w-6xl grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {testimonials.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewportOnce}
            whileHover={{ y: -6 }}
            transition={{ duration: 0.5, delay: (index % 3) * 0.08 }}
            className="flex flex-col rounded-card-lg bg-card p-7 shadow-card"
          >
            <span className="font-accent text-5xl leading-none text-cobalt/50">&ldquo;</span>
            <p className="-mt-3 flex-1 text-[0.95rem] leading-relaxed text-ink/80">
              {item.quote}
            </p>
            <div className="mt-6 flex items-center gap-3 border-t border-ink/5 pt-5">
              <span
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-semibold ${avatarTones[index % avatarTones.length]}`}
              >
                {item.name[0]}
              </span>
              <div>
                <p className="text-sm font-semibold text-ink">{item.name}</p>
                <p className="text-xs font-medium text-cobalt-hover">{item.category}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
