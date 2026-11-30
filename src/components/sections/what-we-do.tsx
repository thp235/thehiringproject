"use client";

import { motion } from "framer-motion";
import { SplitHeadline } from "@/components/ui/split-headline";
import { PillButton } from "@/components/ui/pill-button";
import { Eyebrow } from "@/components/ui/eyebrow";
import { MockPhoto } from "@/components/ui/mock-photo";
import { ResumeMock, LinkedInHeaderMock, JobListingMock } from "@/components/ui/mock-ui-cards";
import { FloatingTag } from "@/components/ui/floating-tag";
import { viewportOnce } from "@/lib/motion";
import { useEnquiry } from "@/lib/enquiry-context";

const stackCards = [
  { id: "resume", node: <ResumeMock />, rotate: -6, x: 0, y: 0 },
  { id: "linkedin", node: <LinkedInHeaderMock />, rotate: 4, x: 60, y: 30 },
  {
    id: "video-call",
    // MOCK — replace with a real photo (Unsplash/Pexels: "video call interview laptop")
    node: (
      <MockPhoto
        alt="[MOCK — replace] Mock interview over a video call on a laptop"
        searchTerm="video call interview laptop"
        kind="call"
      />
    ),
    rotate: -3,
    x: 20,
    y: 70,
  },
  { id: "jobboard", node: <JobListingMock />, rotate: 7, x: 90, y: 90 },
  {
    id: "reviewing",
    // MOCK — replace with a real photo (Unsplash/Pexels: "professional reviewing documents desk")
    node: (
      <MockPhoto
        alt="[MOCK — replace] Professional reviewing documents at a desk"
        searchTerm="professional reviewing documents desk"
        tone="navy"
      />
    ),
    rotate: -8,
    x: 50,
    y: 140,
  },
];

export function WhatWeDo() {
  const { open } = useEnquiry();

  return (
    <section className="overflow-x-clip px-5 py-16 sm:px-6 sm:py-20 md:px-10 lg:py-32">
      <div className="mx-auto flex max-w-7xl flex-col gap-12 lg:grid lg:grid-cols-2 lg:items-center lg:gap-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOnce}
          transition={{ duration: 0.6 }}
        >
          <Eyebrow>What we do</Eyebrow>
          <SplitHeadline
            as="h2"
            segments={["Resume.", "LinkedIn.", "Interviews.", "&", "the opportunities", "you deserve."]}
            accentSegments={["the opportunities", "you deserve."]}
            className="mt-4 text-heading font-bold"
          />
          <p className="mt-6 max-w-md text-base text-ink/70">
            Most qualified people don&apos;t miss out because they lack
            skills. They miss out because their profile doesn&apos;t show
            what they&apos;re capable of. We help you see where you stand,
            close the gaps and present yourself the way employers want to see
            you.
          </p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:flex-wrap">
            <PillButton onClick={() => open()} className="w-full sm:w-auto">
              Enquire now
            </PillButton>
            <PillButton href="#how-it-works" variant="secondary">
              See how it works
            </PillButton>
          </div>
        </motion.div>

        {/* Desktop / tablet: overlapping diagonal stack */}
        <div className="relative mx-auto hidden h-[420px] w-full max-w-sm md:block lg:h-[480px]">
          {stackCards.map((card, index) => (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, x: 120, rotate: 0 }}
              whileInView={{ opacity: 1, x: card.x, rotate: card.rotate }}
              viewport={viewportOnce}
              transition={{ duration: 0.6, delay: index * 0.08, ease: "easeOut" }}
              className="absolute left-0 top-0 h-48 w-40 origin-center sm:h-56 sm:w-48"
              style={{ top: card.y }}
            >
              {card.node}
            </motion.div>
          ))}
          <div className="absolute -right-2 bottom-4 hidden sm:block">
            <FloatingTag tone="cobalt" delay={0.6}>
              Profile building
            </FloatingTag>
          </div>
        </div>

        {/* Mobile: horizontal swipe row, scroll-snap, peek of next card */}
        <div className="-mx-5 flex gap-4 overflow-x-auto px-5 pb-2 sm:-mx-6 sm:px-6 md:hidden [scrollbar-width:none] [&::-webkit-scrollbar]:hidden" style={{ scrollSnapType: "x mandatory" }}>
          {stackCards.map((card) => (
            <div
              key={card.id}
              style={{ scrollSnapAlign: "start" }}
              className="h-56 w-[80%] shrink-0"
            >
              {card.node}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
