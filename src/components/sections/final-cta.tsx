"use client";

import { SplitHeadline } from "@/components/ui/split-headline";
import { PillButton } from "@/components/ui/pill-button";
import { useEnquiry } from "@/lib/enquiry-context";

export function FinalCTA() {
  const { open } = useEnquiry();

  return (
    <section className="overflow-x-clip px-5 py-16 sm:px-6 sm:py-20 md:px-10 lg:py-32">
      <div className="mx-auto max-w-5xl rounded-card-lg bg-navy px-6 py-16 text-center text-white sm:px-10 sm:py-20">
        <SplitHeadline
          as="h2"
          segments={["Ready to become", "job-ready?"]}
          accentSegments={["job-ready?"]}
          className="mx-auto text-heading font-bold"
        />
        <p className="mx-auto mt-5 max-w-xl text-base text-white/70">
          Tell us where you are and where you want to go. We&apos;ll help you
          work out the next step.
        </p>
        <div className="mt-8 flex justify-center">
          <PillButton onClick={() => open()} variant="white" className="w-full sm:w-auto">
            Enquire now
          </PillButton>
        </div>
      </div>
    </section>
  );
}
