// Content sourced from the client's "About Us" document. Testimonials are
// real, client-supplied quotes (first name + category only, as given) — not
// invented. Anything still marked [PLACEHOLDER] / [SQUARE BRACKETS] needs a
// real asset before launch.

export const calendlyUrl = "/book";

export const navLinks = [
  { label: "Score your profile", href: "/readiness-score" },
  { label: "How it works", href: "#how-it-works" },
  { label: "Who it's for", href: "#who-its-for" },
  { label: "Coaches", href: "#coaches" },
  { label: "Stories", href: "#stories" },
];

export const heroTags = [
  "Profile assessed",
  "Resume repositioned",
  "LinkedIn optimised",
  "Interview ready",
];

export const experienceOptions = ["0–2 years", "3–5 years", "6–10 years", "10+ years"];

export const challengeOptions = [
  "Not getting shortlisted",
  "Resume",
  "LinkedIn",
  "Approaching recruiters",
  "Interviews",
  "Not sure where I stand",
];

export const jobReadyProgramSteps = [
  {
    id: "assessment",
    number: "01",
    title: "Profile assessment",
    description:
      "We review your experience, resume and LinkedIn to see exactly where you stand in the Australian market.",
  },
  {
    id: "gap-analysis",
    number: "02",
    title: "Gap analysis",
    description:
      "We identify what's holding your profile back and build a clear plan to close those gaps.",
  },
  {
    id: "resume",
    number: "03",
    title: "Resume repositioning",
    description:
      "Your resume, rebuilt around the roles you want and the way Australian recruiters read applications.",
  },
  {
    id: "linkedin",
    number: "04",
    title: "LinkedIn & SEEK optimisation",
    description:
      "A profile that tells your story, gets found by recruiters on LinkedIn and SEEK, and earns their trust.",
  },
  {
    id: "recruiter-strategy",
    number: "05",
    title: "Recruiter strategy",
    description:
      "Targeting the right companies and decision makers — who to approach, what to say and how to follow up with confidence.",
  },
  {
    id: "interviews",
    number: "06",
    title: "Interview preparation",
    description:
      "Mock interviews and real feedback, so you know how to position yourself before the real one.",
  },
];

export const jobReadyProgramTabs = [
  { id: "program", label: "The Program" },
  { id: "what-you-get", label: "What you get" },
] as const;

export const whatYouGetItems = [
  "Personalised 1:1 career coaching",
  "ATS-friendly resume & LinkedIn optimisation",
  "Australian job market insights & hidden job market strategies",
  "Recruiter outreach, networking & referral strategies",
  "Mock interviews with personalised feedback",
  "Practical job search strategies & ongoing mentor support",
];

export const questionsWeHear = [
  "Why aren't my applications getting shortlisted?",
  "What are Australian employers really looking for?",
  "How do I make my resume and LinkedIn tell my story?",
  "How do I approach recruiters with confidence?",
  "How do I walk into an interview knowing how to position myself?",
];

export const questionsClosingLine =
  "If you've asked any of these, you're not behind. You just haven't been shown how the system works — yet.";

// ---- Our story (collective — no individual founder) ----

export const ourStory = {
  eyebrow: "Our story",
  intro:
    "We didn't start with a business plan. We started by helping people, one professional at a time, until thousands of conversations showed us something we couldn't ignore.",
  whereItBegan: {
    heading: "Where it began",
    paragraphs: [
      "Long before The Hiring Project had a name, we were already doing this work. Reviewing resumes late at night. Jumping on calls with someone who had just been rejected again. Helping a friend of a friend prepare for an interview that could change their life.",
      "Word spread. One conversation became ten, then hundreds, then thousands. Engineers and analysts. Marketers and nurses. Accountants, designers, fresh graduates and senior leaders with decades of experience. Many had moved countries. Many had invested everything they had, their savings, their family's hopes and years of study, into building a better future.",
      "And almost every one of them was struggling to get a job.",
    ],
  },
  quotes: {
    heading: "What we kept hearing",
    subheading: "Different people. The same sentences.",
    items: [
      "I've applied to hundreds of jobs and nobody calls back.",
      "I have years of experience, but it doesn't seem to count here.",
      "I don't know what recruiters are actually looking for.",
      "I'm starting to think something is wrong with me.",
    ],
    closingLine: "Nothing was wrong with them. Nobody had shown them how the game is played.",
  },
  pattern: {
    heading: "The pattern we couldn't ignore",
    intro: "Again and again, talented people were being filtered out for the same four reasons.",
    reasons: [
      {
        number: "01",
        title: "The wrong resume",
        description: "Written for another job market. Duties, not results. Lost in the first few seconds.",
      },
      {
        number: "02",
        title: "Invisible online",
        description: "LinkedIn and SEEK profiles recruiters never find, telling no clear story.",
      },
      {
        number: "03",
        title: "No strategy",
        description: "Applying everywhere, connecting with no one, and hoping someone notices.",
      },
      {
        number: "04",
        title: "Interviews that undersell",
        description: "Real ability, explained in a way the person across the table doesn't hear.",
      },
    ],
    closingLine: "None of these are talent problems. Every one of them can be fixed.",
  },
  moment: {
    heading: "The moment we decided",
    paragraphs: [
      "The more people we helped, the clearer it became. When someone finally understood how hiring really works, everything changed. Resumes started getting responses. Recruiters started reaching out. Interviews stopped feeling like interrogations and started feeling like conversations. People who had almost given up started getting offers.",
      "We saw that transformation again and again, and we realised it shouldn't depend on knowing the right person or getting lucky. Every talented professional deserves a clear path.",
    ],
  },
  pullQuote: "So we built The Hiring Project to give them one.",
  whereWeAreGoing: {
    heading: "Where we are, and where we're going",
    body: "We've worked with professionals across industries and helped candidates land roles in Australia — people who once felt invisible and are now building the careers they crossed the world for. And we're just getting started: our goal is a world where talent never goes unseen.",
  },
};

export const coachesInfo = {
  eyebrow: "Our mentors",
  headline: "Learn from people who lead the industries you want to break into",
  paragraphs: [
    "Our mentors are senior leaders, engineers and advisors working across AI, data science, tech consulting and beyond. They guide you through your journey with real industry knowledge — not theory.",
    "They know what hiring managers look for, how to position your skills and what it takes to stand out in competitive markets like Australia.",
  ],
};

export const coaches = [
  {
    id: "dr-mukundan",
    name: "Dr. Mukundan A P",
    title: "Data Management & AI Leader",
    bio: "Ex-President of AI & Data Science. Chief Growth Officer and Board Director with a PhD. Expert in data governance, explainable AI and B2B growth strategy.",
    image: "/coaches/dr-mukundan.png",
    specialities: ["AI & Data Science", "Data Governance", "Leadership"],
  },
  {
    id: "ankur-napa",
    name: "Ankur Napa",
    title: "Growth Officer at Disruptive Advantage",
    bio: "Former brewer turned digital transformation leader. Brewed at SABMiller India, Kaama Breweries and United Breweries before leading data & AI at AB InBev. Holds an MSc in Data Science and an MSc in Brewing & Alcohol Technology.",
    image: "/coaches/ankur-napa.png",
    specialities: ["Data & AI", "Digital Transformation", "FMCG"],
  },
  {
    id: "jayveer-nanda",
    name: "Jayveer Nanda",
    title: "Data Science & Gen AI Engineering Leader",
    bio: "Leader in data science, Gen AI and engineering with expertise in AIML, business analytics and mentoring. Consultant, SME and AI/ML trainer with 50,000+ LinkedIn followers.",
    image: "/coaches/jayveer-nanda.png",
    specialities: ["Data Science", "Gen AI", "Mentoring"],
  },
  {
    id: "krunal-tanna",
    name: "Krunal Tanna",
    title: "Senior Agentic AI Engineer at CloudBees",
    bio: "Building production-grade AI systems in Australia. Expert in RAG, knowledge graphs, LLMOps and MLOps. Hands-on engineer who knows what tech teams hire for.",
    image: "/coaches/krunal-tanna.png",
    specialities: ["AI Engineering", "RAG & LLMOps", "Australia Market"],
  },
];

export const beyondJobSearch = {
  eyebrow: "More than a job search",
  headline: "We don't just help you get hired. We help you build a better life.",
  intro:
    "A job is one income. Skills are a future. That's why our extended programme goes beyond the job search, teaching the skills that give you options for the rest of your career.",
  items: [
    {
      id: "entrepreneurship",
      icon: "target" as const,
      title: "Entrepreneurship",
      description: "Think like a founder, spot opportunities and build something of your own.",
    },
    {
      id: "freelancing",
      icon: "handshake" as const,
      title: "Freelancing",
      description: "Turn your expertise into paid work and extra income.",
    },
    {
      id: "website",
      icon: "globe" as const,
      title: "Your own website",
      description: "Build a professional presence you own and control.",
    },
    {
      id: "personal-brand",
      icon: "pen" as const,
      title: "Blogging and personal brand",
      description: "Share what you know so opportunities come to you.",
    },
    {
      id: "real-projects",
      icon: "briefcase" as const,
      title: "Real projects",
      description: "Hands-on assignments that become proof of what you can do.",
    },
  ],
};

export const howWeWork = {
  eyebrow: "How we work",
  headline: "Personal. Practical. Honest.",
  items: [
    {
      id: "start-with-you",
      title: "We start with you",
      description: "Your background, goals and real gaps, not a one-size-fits-all template.",
    },
    {
      id: "step-by-step",
      title: "Step by step",
      description: "A clear plan for each week, so you always know what to do next.",
    },
    {
      id: "real-feedback",
      title: "Real feedback",
      description: "Honest input from coaches who know what recruiters want, even when it's hard to hear.",
    },
    {
      id: "in-your-corner",
      title: "In your corner",
      description: "Support through the rejections, the doubts and the wins, until you get there.",
    },
  ],
};

export const whatWeBelieve = {
  eyebrow: "What we believe",
  headline: "Honesty first. Always.",
  body: "We don't promise jobs, and we don't give visa advice. Anyone who guarantees you a job isn't telling you the truth. What we do promise: to show you exactly how hiring works, help you present your real value, and stay in your corner while you do the work.",
};

export const whoItsForCards = [
  {
    id: "planning-move",
    icon: "compass" as const,
    title: "Planning a move to Australia",
    description:
      "You want to understand the market and arrive with a profile employers take seriously.",
  },
  {
    id: "not-getting-interviews",
    icon: "target" as const,
    title: "Already in Australia, not getting interviews",
    description: "You're applying, but the shortlists aren't coming. We find out why.",
  },
  {
    id: "changing-careers",
    icon: "briefcase" as const,
    title: "Changing careers or industries",
    description:
      "You have transferable skills; we help you position them for a new direction.",
  },
  {
    id: "under-positioned",
    icon: "handshake" as const,
    title: "Experienced, but under-positioned",
    description: "Years of experience that your resume and LinkedIn don't yet reflect.",
  },
];

export const faqItems = [
  {
    id: "guarantee",
    question: "Do you guarantee a job?",
    answer:
      "No. No honest coach can, and anyone who does is selling you something else. What we do guarantee is a system that makes you un-ignorable to recruiters. If you complete every step in your first 30 days and don't receive a single callback from an employer, we keep coaching you at no extra cost until you do.",
  },
  {
    id: "cost",
    question: "How much does it cost?",
    answer:
      "Programs start from A$990. The free 30-minute strategy call helps you choose the right one for your situation. There's no pressure to buy on the call — if we're not the right fit, we'll tell you.",
  },
  {
    id: "how-long",
    question: "How long does it take?",
    answer:
      "The full Job Ready Program runs 8 weeks. Most clients start getting callbacks within 3 weeks of rebuilding their profile. Weekly sprints keep things moving without overwhelming your current schedule.",
  },
  {
    id: "already-there",
    question: "Do I need to be in Australia already?",
    answer:
      "You need valid Australian work rights — student, 485, 482, 189, 190, partner, PR, or citizen all work. If you're still offshore, we're happy to speak, but we can only start the program once you've arrived and your work rights are active.",
  },
  {
    id: "industries",
    question: "Which industries do you cover?",
    answer:
      "Technology, data, business, finance, engineering, marketing, healthcare, and other corporate roles. Our mentors cover AI, data science, digital transformation and engineering in depth — but the job-search system we build with you works across industries.",
  },
  {
    id: "not-working",
    question: "What if it's not working for me?",
    answer:
      "If you complete every step in your first 30 days and don't get a single callback, we keep coaching you at no extra cost until you do. If you don't complete the steps, no refund applies. We're upfront about this so there are no surprises before you start.",
  },
  {
    id: "why-cost",
    question: "Why does this cost more than other coaches?",
    answer:
      "Most career coaches have no industry experience in the role you want. Our 4 mentors are senior professionals who've actually hired for those roles. You're not paying for coaching — you're paying for access to the people who make hiring decisions, plus the system that gets you in front of them.",
  },
  {
    id: "who-not",
    question: "Who shouldn't apply for this?",
    answer:
      "If you're looking for a shortcut, a guaranteed job, visa help, or someone to apply on your behalf — we're not the right fit. If you're ready to put in 2 focused hours a day for 4–8 weeks on top of your current schedule, we are.",
  },
];

// ---- Testimonials — real, client-supplied (name + category + quote) ----

export const testimonials = [
  {
    id: "puja",
    name: "Puja",
    category: "Interview prep",
    quote:
      "Interviews were always where I fell apart. I knew my work, but I'd ramble and undersell myself. The mock interviews at The Hiring Project changed that. My coach made me answer with real examples, gave honest feedback after every round, and we practised until it felt natural. In my next real interview, I actually felt calm.",
  },
  {
    id: "anushka",
    name: "Anushka",
    category: "Resume",
    quote:
      "I'd been sending the same resume everywhere and hearing nothing. My coach showed me it was written for back home, not for Australian recruiters. We rebuilt it around results instead of duties and matched it to each job ad. For the first time, recruiters started calling me back.",
  },
  {
    id: "sarthak",
    name: "Sarthak",
    category: "Job-search strategy",
    quote:
      "I was applying to 20 jobs a day and burning out. The biggest thing I learned was strategy. We picked the right roles and companies, and I sent fewer applications that were actually tailored. It sounds simple, but it completely changed how I approached my job search.",
  },
  {
    id: "sri",
    name: "Sri",
    category: "LinkedIn & SEEK",
    quote:
      "I didn't realise how much my LinkedIn and SEEK profiles mattered until we fixed them. My headline, summary and experience finally told one clear story. Within a couple of weeks, I started getting messages from recruiters instead of chasing them.",
  },
  {
    id: "atharv",
    name: "Atharv",
    category: "Networking",
    quote:
      "Networking felt awkward to me. I didn't know who to message or what to say. My coach helped me find the right people at the companies I wanted and write messages that felt genuine, not pushy. Those conversations opened doors that online applications never did.",
  },
  {
    id: "krishna",
    name: "Krishna",
    category: "The coaches",
    quote:
      "What stood out was the coaches themselves. They knew the recruitment process inside out, and they genuinely cared. At a point when I was losing confidence, they kept me focused and honest about what needed to change. It never felt like a course. It felt like having someone in my corner.",
  },
  {
    id: "teja",
    name: "Teja Sri",
    category: "Career transition",
    quote:
      "My mentor is one such person I wish every career aspirant could interact with — a rare gem whose determination and knowledge help people excel in their careers. Her guidance and vision helped me through my career transition with The Hiring Project. She has only one motive: to see 10X growth in her client's professional journey.",
  },
  {
    id: "rishi",
    name: "Rishi Pandey",
    category: "Resume & LinkedIn",
    quote:
      "My mentor is really aware of what's needed in the industry and understands the capabilities of the mentored end. Through The Hiring Project, I gained complete clarity on the recruitment process, built the right skills, improved my resume and LinkedIn profile, and received honest, actionable feedback every step of the way.",
  },
  {
    id: "mohit",
    name: "Mohit Sharma",
    category: "Industry insights",
    quote:
      "My mentor has a sound knowledge of diverse industries and job market requirements. They're an active listener, and their ability to give constructive, honest feedback helps a lot. The Hiring Project, under their guidance, gave me the right direction, industry insights and practical support to build a strong professional portfolio.",
  },
  {
    id: "mohit-patel",
    name: "Mohit Patel",
    category: "Resume & recruitment",
    quote:
      "Connecting the recruiter and job seekers is not an easy task. The Hiring Project helped me understand the recruitment process and build a strong resume, which got me shortlisted at a very early stage. I'm a big fan of The Hiring Project — you have been a great mentor.",
  },
  {
    id: "karandheer",
    name: "Karandheer Malik",
    category: "Career transition",
    quote:
      "My industry mentor was a natural coach and a great guide — proactively connecting, listening carefully and honing in on the tiniest of threads. During my journey with The Hiring Project, their support helped me gain practical clarity, build the right skills and confidently navigate my career transition. They helped me understand the recruitment process, improve my resume, strengthen my LinkedIn profile and get shortlisted for opportunities at a much earlier stage.",
  },
];

export const screenshotTestimonials = [
  {
    id: "ss-mohit-sharma",
    name: "Mohit Sharma",
    platform: "LinkedIn",
    image: "/testimonials/mohit-sharma.png",
  },
  {
    id: "ss-mohit-patel",
    name: "Mohit Patel",
    platform: "WhatsApp",
    image: "/testimonials/mohit-patel.png",
  },
  {
    id: "ss-teja-sri",
    name: "Teja Sri",
    platform: "LinkedIn",
    image: "/testimonials/teja-sri.png",
  },
  {
    id: "ss-karandheer-malik",
    name: "Karandheer Malik",
    platform: "LinkedIn",
    image: "/testimonials/karandheer-malik.png",
  },
  {
    id: "ss-rishi-pandey",
    name: "Rishi Pandey",
    platform: "LinkedIn",
    image: "/testimonials/rishi-pandey.png",
  },
];

export const placementLogos = [
  { id: "cimic", name: "CIMIC", image: "/logos/cimic.png" },
  { id: "laing-orourke", name: "Laing O'Rourke", image: "/logos/laing-orourke.png" },
  { id: "neuren", name: "Neuren", image: "/logos/neuren.png" },
  { id: "botanix", name: "Botanix", image: "/logos/botanix.png" },
  { id: "catapult", name: "Catapult", image: "/logos/catapult.png" },
  { id: "hilti", name: "Hilti", image: "/logos/hilti.png" },
  { id: "megaport", name: "Megaport", image: "/logos/megaport.png" },
  { id: "siteminder", name: "SiteMinder", image: "/logos/siteminder.png" },
  { id: "telstra", name: "Telstra", image: "/logos/telstra.png" },
  { id: "atlassian", name: "Atlassian", image: "/logos/atlassian.png" },
];

export const resourceItems = [
  {
    id: "resume-template",
    title: "Australian resume template",
    description: "A ready-to-edit resume built around what Australian recruiters check first.",
    file: "/resources/australian-resume-template.pdf",
    thumbnail: "/resources/thumbnails/australian-resume-template.png",
  },
  {
    id: "linkedin-template",
    title: "LinkedIn profile template",
    description: "Turn your resume into a profile that tells the same story, section by section.",
    file: "/resources/linkedin-profile-template.pdf",
    thumbnail: "/resources/thumbnails/linkedin-profile-template.png",
  },
  {
    id: "seek-template",
    title: "SEEK profile template",
    description: "Everything your SEEK profile needs, from summary to screening questions.",
    file: "/resources/seek-profile-template.pdf",
    thumbnail: "/resources/thumbnails/seek-profile-template.png",
  },
];

export const toolDockItems = [
  { id: "linkedin", label: "LinkedIn" },
  { id: "seek", label: "SEEK" },
  { id: "indeed", label: "Indeed" },
  { id: "canva", label: "Canva" },
  { id: "docs", label: "Google Docs" },
  { id: "calendly", label: "Calendly" },
];

export const contactEmail = "support@thehiringproject.co";
export const contactPhone = "+61 3 4708 4182";
export const contactAddress = "Collins Square, Docklands, Melbourne VIC 3008";

export const footerColumns = [
  {
    title: "Program",
    links: [
      { label: "The Job Ready Program", href: "#how-it-works" },
      { label: "Who it's for", href: "#who-its-for" },
      { label: "FAQ", href: "#faq" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "Our story", href: "#our-story" },
      { label: "Stories", href: "#stories" },
      { label: "After the job →", href: "/after-the-job" },
      { label: "Contact", href: `mailto:${contactEmail}` },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Resume template", href: "#resources" },
      { label: "LinkedIn template", href: "#resources" },
      { label: "SEEK template", href: "#resources" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy", href: "/privacy" },
      { label: "Terms", href: "/terms" },
      { label: "Cookie Policy", href: "/cookie-policy" },
    ],
  },
];
