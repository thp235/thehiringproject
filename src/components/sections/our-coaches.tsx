"use client";

import { motion } from "framer-motion";
import { SplitHeadline } from "@/components/ui/split-headline";
import { PillButton } from "@/components/ui/pill-button";
import { HandshakeIcon } from "@/components/ui/icons";
import { viewportOnce } from "@/lib/motion";
import { useEnquiry } from "@/lib/enquiry-context";
import { coachesInfo } from "@/data/content";

export function OurCoaches() {
  const { open } = useEnquiry();

  return (
    <section id="coaches" className="overflow-x-clip px-5 py-16 sm:px-6 sm:py-20 md:px-10 lg:py-32">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={viewportOnce}
        transition={{ duration: 0.6 }}
        className="mx-auto flex max-w-4xl flex-col items-center rounded-card-lg bg-navy px-6 py-14 text-center text-white sm:px-12"
      >
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white/10">
          <HandshakeIcon className="h-6 w-6" />
        </span>
        <p className="eyebrow mt-6 text-white/60">{coachesInfo.eyebrow}</p>
        <SplitHeadline
          as="h2"
          segments={coachesInfo.headline.split(" ")}
          accentSegments={["other", "side", "of", "the", "table"]}
          className="mx-auto mt-4 max-w-2xl text-heading font-bold"
        />
        <div className="mt-6 max-w-2xl space-y-4 text-base leading-relaxed text-white/80">
          {coachesInfo.paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
        <div className="mt-8">
          <PillButton onClick={() => open()} variant="white">
            Enquire now
          </PillButton>
        </div>
      </motion.div>
    </section>
  );
}
