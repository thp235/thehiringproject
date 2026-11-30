import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { Hero } from "@/components/sections/hero";
import { WhatWeDo } from "@/components/sections/what-we-do";
import { VideoIntro } from "@/components/sections/video-intro";
import { QuestionsWeHear } from "@/components/sections/questions-we-hear";
import { StatementScene } from "@/components/sections/statement-scene";
import { JobReadyProgram } from "@/components/sections/job-ready-program";
import { Community } from "@/components/sections/community";
import { WhyIStartedThis } from "@/components/sections/why-i-started-this";
import { Stories } from "@/components/sections/stories";
import { Resources } from "@/components/sections/resources";
import { ToolsDock } from "@/components/sections/tools-dock";
import { MeetFounder } from "@/components/sections/meet-founder";
import { WhoItsFor } from "@/components/sections/who-its-for";
import { WhatMakesUsDifferent } from "@/components/sections/what-makes-us-different";
import { MarqueeBand } from "@/components/sections/marquee-band";
import { SplitCards } from "@/components/sections/split-cards";
import { FAQ } from "@/components/sections/faq";
import { FinalCTA } from "@/components/sections/final-cta";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <WhatWeDo />
        <VideoIntro />
        <QuestionsWeHear />
        <StatementScene />
        <JobReadyProgram />
        <Community />
        <WhyIStartedThis />
        <Stories />
        <Resources />
        <ToolsDock />
        <MeetFounder />
        <WhoItsFor />
        <WhatMakesUsDifferent />
        <MarqueeBand />
        <SplitCards />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
