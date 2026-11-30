"use client";

import { useRef, useState } from "react";
import { Eyebrow } from "@/components/ui/eyebrow";
import { SplitHeadline } from "@/components/ui/split-headline";
import { PillButton } from "@/components/ui/pill-button";
import { DocumentCoverMock } from "@/components/ui/mock-ui-cards";
import { ChevronLeftIcon, ChevronRightIcon } from "@/components/ui/icons";
import { useEnquiry } from "@/lib/enquiry-context";
import { resourceItems } from "@/data/content";

export function Resources() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const { open } = useEnquiry();

  function scrollBy(direction: 1 | -1) {
    const track = trackRef.current;
    if (!track) return;
    track.scrollBy({ left: direction * 320, behavior: "smooth" });
  }

  function handleScroll() {
    const track = trackRef.current;
    if (!track) return;
    const max = track.scrollWidth - track.clientWidth;
    setProgress(max > 0 ? track.scrollLeft / max : 0);
  }

  return (
    <section id="resources" className="overflow-x-clip px-5 py-16 sm:px-6 sm:py-20 md:px-10 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Eyebrow>Get started free</Eyebrow>
            <SplitHeadline
              as="h2"
              segments={["Resources for", "your search."]}
              accentSegments={["your search."]}
              className="mt-4 max-w-xl text-heading font-bold"
            />
          </div>
          <PillButton href="#resources" variant="secondary">
            View all
          </PillButton>
        </div>

        <div
          ref={trackRef}
          onScroll={handleScroll}
          className="-mx-5 mt-12 flex gap-5 overflow-x-auto px-5 pb-4 sm:-mx-6 sm:px-6 md:-mx-10 md:px-10 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          style={{ scrollSnapType: "x mandatory" }}
        >
          {resourceItems.map((item, index) => (
            <div
              key={item.id}
              style={{ scrollSnapAlign: "start" }}
              className="flex min-w-[82%] flex-col rounded-card-lg bg-card p-6 shadow-card sm:min-w-[300px]"
            >
              <div className="relative">
                <DocumentCoverMock title={item.title} index={index} />
                <span className="absolute right-3 top-3 rounded-full bg-ink/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-ink/70">
                  Coming soon
                </span>
              </div>
              <h3 className="mt-5 text-lg font-semibold text-ink">{item.title}</h3>
              <p className="mt-2 text-sm text-ink/60">{item.description}</p>
              <button
                type="button"
                onClick={() => open(item.title)}
                className="mt-6 self-start text-sm font-semibold text-cobalt transition-colors hover:text-cobalt-hover"
              >
                Get notified
              </button>
            </div>
          ))}
        </div>

        <div className="mt-6 flex items-center gap-4">
          <div className="h-1 flex-1 overflow-hidden rounded-full bg-ink/10">
            <div
              className="h-full rounded-full bg-cobalt transition-[width]"
              style={{ width: `${Math.max(progress * 100, 8)}%` }}
            />
          </div>
          <div className="hidden gap-2 md:flex">
            <button
              type="button"
              aria-label="Scroll resources left"
              onClick={() => scrollBy(-1)}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-ink/10 text-ink/70 transition-colors hover:border-cobalt hover:text-cobalt"
            >
              <ChevronLeftIcon className="h-4 w-4" />
            </button>
            <button
              type="button"
              aria-label="Scroll resources right"
              onClick={() => scrollBy(1)}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-ink/10 text-ink/70 transition-colors hover:border-cobalt hover:text-cobalt"
            >
              <ChevronRightIcon className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
