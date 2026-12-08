"use client";

import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Eyebrow } from "@/components/ui/eyebrow";
import { SplitHeadline } from "@/components/ui/split-headline";
import { viewportOnce } from "@/lib/motion";
import { testimonials, screenshotTestimonials } from "@/data/content";

const avatarTones = [
  "bg-cobalt-pale text-navy",
  "bg-navy text-white",
  "bg-cobalt text-white",
];

const MOBILE_LIMIT = 6;

export function Testimonials() {
  const [lightbox, setLightbox] = useState<string | null>(null);
  const [showAll, setShowAll] = useState(false);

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

      {/* Screenshot testimonials */}
      <div className="mx-auto mt-20 max-w-3xl text-center">
        <Eyebrow>Real feedback</Eyebrow>
        <h3 className="mt-4 text-2xl font-bold text-ink sm:text-3xl">
          Straight from their messages
        </h3>
      </div>

      {/* Desktop / tablet: masonry grid */}
      <div className="mx-auto mt-12 hidden columns-2 gap-6 sm:block lg:columns-3" style={{ maxWidth: "72rem" }}>
        {screenshotTestimonials.map((item, index) => (
          <ScreenshotCard key={item.id} item={item} index={index} onOpen={setLightbox} />
        ))}
      </div>

      {/* Mobile: horizontal swipe carousel */}
      <div className="-mx-5 mt-12 flex gap-4 overflow-x-auto px-5 pb-2 sm:hidden [scrollbar-width:none] [&::-webkit-scrollbar]:hidden" style={{ scrollSnapType: "x mandatory" }}>
        {screenshotTestimonials.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setLightbox(item.image)}
            style={{ scrollSnapAlign: "start" }}
            className="w-[75%] shrink-0 overflow-hidden rounded-card-lg bg-card shadow-card"
          >
            <Image
              src={item.image}
              alt={`${item.name} testimonial on ${item.platform}`}
              width={400}
              height={500}
              className="w-full"
            />
            <div className="flex items-center gap-2 px-4 py-3">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-navy text-[10px] font-semibold text-white">
                {item.name[0]}
              </span>
              <span className="text-xs font-semibold text-ink">{item.name}</span>
              <span className="ml-auto rounded-full bg-cobalt-pale px-2 py-0.5 text-[10px] font-medium text-navy">
                {item.platform}
              </span>
            </div>
          </button>
        ))}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setLightbox(null)}
            className="fixed inset-0 z-[200] flex items-center justify-center bg-ink/60 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="relative max-h-[90vh] max-w-lg overflow-auto rounded-card-lg bg-card shadow-card-hover"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setLightbox(null)}
                aria-label="Close"
                className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/80 text-ink/60 backdrop-blur-sm transition-colors hover:bg-white hover:text-ink"
              >
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M1 1l12 12M13 1 1 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
              </button>
              <Image
                src={lightbox}
                alt="Testimonial screenshot"
                width={800}
                height={1000}
                className="w-full"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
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

function ScreenshotCard({
  item,
  index,
  onOpen,
}: {
  item: (typeof screenshotTestimonials)[number];
  index: number;
  onOpen: (src: string) => void;
}) {
  return (
    <motion.button
      type="button"
      onClick={() => onOpen(item.image)}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={viewportOnce}
      transition={{ duration: 0.5, delay: (index % 3) * 0.08 }}
      className="group mb-6 block w-full break-inside-avoid overflow-hidden rounded-card-lg bg-card shadow-card transition-shadow hover:shadow-card-hover"
    >
      <Image
        src={item.image}
        alt={`${item.name} testimonial on ${item.platform}`}
        width={600}
        height={800}
        className="w-full transition-transform duration-300 group-hover:scale-[1.02]"
      />
      <div className="flex items-center gap-2 px-5 py-4">
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-navy text-xs font-semibold text-white">
          {item.name[0]}
        </span>
        <span className="text-sm font-semibold text-ink">{item.name}</span>
        <span className="ml-auto rounded-full bg-cobalt-pale px-2.5 py-1 text-xs font-medium text-navy">
          {item.platform}
        </span>
      </div>
    </motion.button>
  );
}
