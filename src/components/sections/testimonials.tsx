"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Eyebrow } from "@/components/ui/eyebrow";
import { SplitHeadline } from "@/components/ui/split-headline";
import { viewportOnce } from "@/lib/motion";
import { testimonials } from "@/data/content";

const avatarTones = [
  "bg-cobalt-pale text-navy",
  "bg-navy text-white",
  "bg-cobalt text-white",
];

const MOBILE_LIMIT = 6;

export function Testimonials() {
  const [showAll, setShowAll] = useState(false);

  return (
    <section id="stories" className="overflow-x-clip px-5 py-16 sm:px-6 sm:py-20 md:px-10 lg:py-32">
      <div className="mx-auto max-w-3xl text-center">
        <Eyebrow>Client testimonials</Eyebrow>
        <SplitHeadline
          as="h2"
          segments={["Real people. Real roles.", "Check them on LinkedIn."]}
          accentSegments={["Check them on LinkedIn."]}
          className="mx-auto mt-4 text-heading font-bold"
        />
        <p className="mx-auto mt-4 max-w-md text-base text-ink/60">
          Talent is everywhere. Positioning is the difference.
        </p>
      </div>

      {/* Desktop / tablet: show all */}
      <div className="mx-auto mt-12 hidden max-w-6xl grid-cols-2 gap-6 sm:grid lg:grid-cols-3">
        {testimonials.map((item, index) => (
          <TestimonialCard key={item.id} item={item} index={index} />
        ))}
      </div>

      {/* Mobile: show first 6 with "Show all" toggle */}
      <div className="mt-12 flex flex-col gap-6 sm:hidden">
        {(showAll ? testimonials : testimonials.slice(0, MOBILE_LIMIT)).map((item, index) => (
          <TestimonialCard key={item.id} item={item} index={index} />
        ))}
        {testimonials.length > MOBILE_LIMIT && !showAll && (
          <button
            type="button"
            onClick={() => setShowAll(true)}
            className="mx-auto rounded-full border border-ink/15 px-6 py-3 text-sm font-semibold text-ink/70 transition-colors hover:border-cobalt hover:text-cobalt"
          >
            Show all {testimonials.length} stories
          </button>
        )}
      </div>

      <div className="mt-10 text-center">
        <a
          href="#stories"
          className="inline-flex items-center gap-2 rounded-full border border-ink/15 px-6 py-3 text-sm font-semibold text-ink/70 transition-colors hover:border-cobalt hover:text-cobalt"
        >
          See all stories →
        </a>
      </div>
    </section>
  );
}

function TestimonialCard({ item, index }: { item: (typeof testimonials)[number]; index: number }) {
  return (
    <motion.div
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
  );
}

