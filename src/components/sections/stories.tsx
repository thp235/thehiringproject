"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Eyebrow } from "@/components/ui/eyebrow";
import { SplitHeadline } from "@/components/ui/split-headline";
import { MockPhoto } from "@/components/ui/mock-photo";
import { PlayIcon, ArrowUpRightIcon } from "@/components/ui/icons";
import { viewportOnce } from "@/lib/motion";
import { storyBentoItems } from "@/data/content";

export function Stories() {
  return (
    <section id="stories" className="overflow-x-clip px-5 py-16 sm:px-6 sm:py-20 md:px-10 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <Eyebrow>Your story</Eyebrow>
        <SplitHeadline
          as="h2"
          segments={["Every career has", "a story."]}
          accentSegments={["a story."]}
          className="mt-4 max-w-2xl text-heading font-bold"
        />

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {storyBentoItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewportOnce}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              whileHover={{ y: -6 }}
              whileTap={{ scale: 0.98 }}
              className={`group relative flex flex-col overflow-hidden rounded-card-lg bg-card p-6 shadow-card ${
                index === 0 ? "md:col-span-2 lg:col-span-1" : ""
              }`}
            >
              <div className="relative mb-6 aspect-[16/10] w-full overflow-hidden rounded-card">
                <MockPhoto alt={item.photoAlt} searchTerm={item.photoSearch} className="rounded-card" />
                {item.hasVideo && (
                  <span className="absolute bottom-3 left-3 flex items-center gap-1.5 rounded-full bg-navy px-3.5 py-1.5 text-xs font-semibold text-white">
                    <PlayIcon className="h-3 w-3" />
                    Play video
                  </span>
                )}
              </div>
              <h3 className="text-lg font-semibold text-ink">{item.title}</h3>
              <p className="mt-2 text-sm text-ink/60">{item.line}</p>
              <Link
                href={item.href}
                className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-cobalt transition-colors hover:text-cobalt-hover"
              >
                Read story
                <ArrowUpRightIcon className="h-3.5 w-3.5" />
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
