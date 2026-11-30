"use client";

import { PillButton } from "@/components/ui/pill-button";
import { MockPhoto } from "@/components/ui/mock-photo";
import { useEnquiry } from "@/lib/enquiry-context";

export function SplitCards() {
  const { open } = useEnquiry();

  return (
    <section className="overflow-x-clip px-5 py-16 sm:px-6 sm:py-20 md:px-10 lg:py-32">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 md:grid-cols-2">
        <div className="flex flex-col justify-between overflow-hidden rounded-card-lg bg-navy p-8 text-white sm:p-10">
          <div>
            <h3 className="text-2xl font-bold tracking-tightest sm:text-3xl">
              Meet the founder
            </h3>
            <div className="mt-8 aspect-[4/3] w-full overflow-hidden rounded-card">
              {/* MOCK — replace with a real photo (Unsplash/Pexels: "coach video call laptop smiling") */}
              <MockPhoto
                alt="[MOCK — replace] Coach smiling on a 1:1 video call with a laptop"
                searchTerm="coach video call laptop smiling"
                kind="call"
                tone="navy"
              />
            </div>
          </div>
          <div className="mt-10">
            <PillButton onClick={() => open()} variant="white">
              Enquire now
            </PillButton>
          </div>
        </div>

        <div className="relative flex flex-col justify-between overflow-hidden rounded-card-lg bg-card p-8 shadow-card sm:p-10">
          <h3 className="relative text-2xl font-bold tracking-tightest text-ink sm:text-3xl">
            Success stories
          </h3>
          <div className="relative mt-8 aspect-[4/3] w-full overflow-hidden rounded-card">
            {/* MOCK — replace with a real photo (Unsplash/Pexels: "professional entering office building") */}
            <MockPhoto
              alt="[MOCK — replace] Professional walking into a modern office building"
              searchTerm="professional entering office building"
              kind="building"
            />
          </div>
          <p className="relative mt-6 max-w-sm text-sm text-ink/60">
            Real searches, real offers — told by the people who went through
            them.
          </p>
          <div className="relative mt-6">
            <PillButton href="#stories">Read stories</PillButton>
          </div>
        </div>
      </div>
    </section>
  );
}
