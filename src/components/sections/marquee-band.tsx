import { CompassIcon, HandshakeIcon, TargetIcon, BriefcaseIcon } from "@/components/ui/icons";

const items = [
  "Talent is everywhere",
  "Beyond job listings",
  "Become job-ready",
  "Your next career starts here",
  "Positioning is the difference",
];

function MarqueeContent() {
  return (
    <>
      {items.map((item, index) => (
        <span key={index} className="flex items-center gap-10 px-6">
          <span className="text-marquee font-bold tracking-tightest text-navy">{item}</span>
          <span className="h-10 w-16 rounded-xl bg-white/70 sm:h-12 sm:w-20" aria-hidden />
        </span>
      ))}
    </>
  );
}

export function MarqueeBand() {
  return (
    <section className="overflow-x-clip px-5 sm:px-6 md:px-10">
      <div className="marquee-group relative mx-auto overflow-hidden rounded-card-lg bg-cobalt-pale py-10">
        <div className="marquee-track flex w-max">
          <MarqueeContent />
          <MarqueeContent />
        </div>

        <div className="pointer-events-none mt-8 flex items-center justify-center gap-10 text-navy/30">
          <CompassIcon className="h-6 w-6" />
          <HandshakeIcon className="hidden h-6 w-6 sm:block" />
          <TargetIcon className="h-6 w-6" />
          <BriefcaseIcon className="hidden h-6 w-6 sm:block" />
        </div>
      </div>
    </section>
  );
}
