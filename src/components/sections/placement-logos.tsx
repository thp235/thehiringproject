import Image from "next/image";
import { Eyebrow } from "@/components/ui/eyebrow";
import { placementLogos } from "@/data/content";

function LogoRow() {
  return (
    <>
      {placementLogos.map((logo) => (
        <span
          key={logo.id}
          className="flex h-16 w-36 shrink-0 items-center justify-center px-4 sm:h-20 sm:w-44"
        >
          <Image
            src={logo.image}
            alt={logo.name}
            width={160}
            height={80}
            className="max-h-12 w-auto object-contain opacity-70 grayscale transition-all duration-300 hover:opacity-100 hover:grayscale-0 sm:max-h-14"
          />
        </span>
      ))}
    </>
  );
}

export function PlacementLogos() {
  return (
    <section className="overflow-x-clip px-5 py-12 sm:px-6 sm:py-16 md:px-10">
      <div className="mx-auto max-w-3xl text-center">
        <Eyebrow>Where our clients work</Eyebrow>
        <p className="mt-3 text-base text-ink/60">
          Our clients have been placed at leading companies across Australia
        </p>
      </div>

      <div className="marquee-group relative mx-auto mt-10 overflow-hidden">
        <div className="marquee-track flex w-max items-center gap-6">
          <LogoRow />
          <LogoRow />
        </div>
      </div>
    </section>
  );
}
