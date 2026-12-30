import type { Metadata } from "next";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { BeyondJobSearch } from "@/components/sections/beyond-job-search";
import { FinalCTA } from "@/components/sections/final-cta";

export const metadata: Metadata = {
  title: "After the Job | The Hiring Project",
  description:
    "Once you're placed, here's what we help you build next — entrepreneurship, freelancing, personal brand and more.",
  robots: { index: true, follow: true },
};

export default function AfterTheJobPage() {
  return (
    <>
      <Nav />
      <main>
        <section className="px-5 pb-4 pt-20 sm:px-6 md:px-10">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-cobalt">
              Extended Programme
            </p>
            <h1 className="mt-3 text-4xl font-bold leading-[1.15] tracking-[-0.02em] text-ink sm:text-5xl">
              After the job
            </h1>
            <p className="mx-auto mt-5 max-w-lg text-base leading-relaxed text-ink/60">
              Once you&apos;re placed, here&apos;s what we help you build next. A job is one income.
              Skills are a future.
            </p>
          </div>
        </section>
        <BeyondJobSearch />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
