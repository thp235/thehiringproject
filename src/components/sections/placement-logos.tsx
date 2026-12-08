import Image from "next/image";
import { placementLogos } from "@/data/content";

function LogoRow() {
  return (
    <>
      {placementLogos.map((logo) => (
        <span
          key={logo.id}
          className="flex h-20 w-48 shrink-0 items-center justify-center px-6 sm:h-24 sm:w-56 lg:h-28 lg:w-64"
        >
          <Image
            src={logo.image}
            alt={logo.name}
            width={220}
            height={110}
            className="max-h-16 w-auto object-contain sm:max-h-20 lg:max-h-24"
          />
        </span>
      ))}
    </>
  );
}

export function PlacementLogos() {
  return (
    <section className="overflow-x-clip py-10 sm:py-14 lg:py-16">
      <p className="mb-8 text-center text-sm font-semibold uppercase tracking-widest text-ink/40 sm:mb-10 sm:text-base">
        Our clients have been placed at
      </p>

      <div className="logo-marquee relative mx-auto overflow-hidden">
        {/* Edge fade masks */}
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-paper to-transparent sm:w-28 lg:w-40" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-paper to-transparent sm:w-28 lg:w-40" />

        <div className="logo-marquee-track flex w-max items-center">
          <LogoRow />
          <LogoRow />
        </div>
      </div>
    </section>
  );
}
