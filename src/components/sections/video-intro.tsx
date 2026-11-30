"use client";

import { useState } from "react";
import { SplitHeadline } from "@/components/ui/split-headline";
import { MockPhoto } from "@/components/ui/mock-photo";
import { PlayIcon, ChevronLeftIcon, ChevronRightIcon } from "@/components/ui/icons";

export function VideoIntro() {
  const [playing, setPlaying] = useState(false);

  return (
    <section className="overflow-x-clip px-5 py-16 sm:px-6 sm:py-20 md:px-10 lg:py-32">
      <div className="mx-auto max-w-6xl">
        <SplitHeadline
          as="h2"
          segments={["Beyond", "the resume."]}
          accentSegments={["the resume."]}
          className="text-center text-heading font-bold"
        />

        {/* MOCK — replace with the real founder/coach intro video + poster frame */}
        <div className="relative mt-12 aspect-[4/5] w-full overflow-hidden rounded-card-lg bg-navy sm:aspect-video">
          {!playing && (
            <MockPhoto
              alt="[MOCK — replace with founder intro video] Coach and candidate in a 1:1 coaching session at a table with a laptop"
              searchTerm="career coaching session laptop"
              kind="call"
              tone="navy"
              className="absolute inset-0 rounded-none"
            />
          )}

          <div className="absolute inset-0 flex items-center justify-center">
            {!playing && (
              <button
                type="button"
                onClick={() => setPlaying(true)}
                aria-label="Play founder introduction video (full screen)"
                className="flex h-16 w-16 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-sm transition-transform hover:scale-105 active:scale-95"
              >
                <PlayIcon className="h-7 w-7" />
              </button>
            )}
          </div>

          <div className="absolute bottom-6 left-6">
            <button
              type="button"
              onClick={() => setPlaying((p) => !p)}
              className="flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-navy shadow-card"
            >
              <PlayIcon className="h-4 w-4" />
              Watch
            </button>
          </div>

          {/* Prev/next — hidden on touch; swipe left/right instead. */}
          <div className="absolute bottom-6 right-6 hidden gap-2 md:flex">
            <button
              type="button"
              aria-label="Previous video"
              className="flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-sm transition-colors hover:bg-white/25"
            >
              <ChevronLeftIcon className="h-4 w-4" />
            </button>
            <button
              type="button"
              aria-label="Next video"
              className="flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-sm transition-colors hover:bg-white/25"
            >
              <ChevronRightIcon className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
