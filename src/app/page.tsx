import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { Hero } from "@/components/sections/hero";
import { WhatWeDo } from "@/components/sections/what-we-do";
import { QuestionsWeHear } from "@/components/sections/questions-we-hear";
import { StatementScene } from "@/components/sections/statement-scene";
import { JobReadyProgram } from "@/components/sections/job-ready-program";
import { ComparisonTable } from "@/components/sections/comparison-table";
import { QuizCtaBanner } from "@/components/sections/quiz-cta-banner";
import { Community } from "@/components/sections/community";
import { OurStory } from "@/components/sections/our-story";
import { BeyondJobSearch } from "@/components/sections/beyond-job-search";
import { Testimonials } from "@/components/sections/testimonials";
import { PlacementLogos } from "@/components/sections/placement-logos";
import { Resources } from "@/components/sections/resources";
import { OurCoaches } from "@/components/sections/our-coaches";
import { WhoItsFor } from "@/components/sections/who-its-for";
import { HowWeWork } from "@/components/sections/how-we-work";
import { WhatWeBelieve } from "@/components/sections/what-we-believe";
import { MarqueeBand } from "@/components/sections/marquee-band";
import { SplitCards } from "@/components/sections/split-cards";
import { FAQ } from "@/components/sections/faq";
import { FinalCTA } from "@/components/sections/final-cta";
import { ExitIntentPopup } from "@/components/exit-intent-popup";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <PlacementLogos />
        <QuizCtaBanner />
        <WhatWeDo />
        <QuestionsWeHear />
        <StatementScene />
        <JobReadyProgram />
        <ComparisonTable />
        <Community />
        <OurStory />
        <BeyondJobSearch />
        <Testimonials />
        <Resources />
        <OurCoaches />
        <WhoItsFor />
        <HowWeWork />
        <WhatWeBelieve />
        <MarqueeBand />
        <SplitCards />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
      <ExitIntentPopup />
    </>
  );
}
