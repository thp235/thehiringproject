"use client";

import { motion } from "framer-motion";
import { Eyebrow } from "@/components/ui/eyebrow";
import { SplitHeadline } from "@/components/ui/split-headline";
import { PillButton } from "@/components/ui/pill-button";
import { MockPhoto } from "@/components/ui/mock-photo";
import { viewportOnce } from "@/lib/motion";
import { useEnquiry } from "@/lib/enquiry-context";
import { founder } from "@/data/content";

// Note: the brief's content section describes a single founder (matching
// the "Why I started this" story elsewhere on the page), so this renders
// one centred founder card rather than a multi-coach grid.
export function MeetFounder() {
  const { open } = useEnquiry();

  return (
    <section id="coaches" className="overflow-x-clip px-5 py-16 sm:px-6 sm:py-20 md:px-10 lg:py-32">
      <div className="mx-auto max-w-3xl text-center">
        <Eyebrow>Meet the founder</Eyebrow>
        <SplitHeadline
          as="h2"
          segments={["Built by someone who's", "done the work."]}
          accentSegments={["done the work."]}
          className="mx-auto mt-4 text-heading font-bold"
        />
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={viewportOnce}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="relative mx-auto mt-10 flex max-w-sm flex-col items-center rounded-card-lg bg-card p-8 shadow-card"
      >
        <span className="absolute -top-3 rounded-full bg-cobalt px-3 py-1 text-xs font-semibold text-white">
          @founder
        </span>
        <div className="mt-4 h-28 w-28 overflow-hidden rounded-full">
          {/* [FOUNDER PHOTO] MOCK — replace with the founder's real portrait, neutral background */}
          <MockPhoto
            alt="[FOUNDER PHOTO] — replace with the founder's real portrait"
            searchTerm="founder portrait, neutral background"
          />
        </div>
        <h3 className="mt-5 text-lg font-semibold text-ink">{founder.name}</h3>
        <p className="mt-1 text-sm text-ink/60">{founder.role}</p>
        <div className="mt-6">
          <PillButton onClick={() => open()} className="px-5 py-2.5 text-sm">
            Enquire now
          </PillButton>
        </div>
      </motion.div>
    </section>
  );
}
