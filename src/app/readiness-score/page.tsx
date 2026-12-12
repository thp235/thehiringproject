"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Logo } from "@/components/ui/logo";
import { calendlyUrl } from "@/data/content";

// ─── Questions ────────────────────────────────────────────────────────────────

type Option = { label: string; value: number };
type Question = { id: string; pillar: Pillar; text: string; options: Option[] };
type Pillar = "Position" | "Prove" | "Reach" | "Convert";

const QUESTIONS: Question[] = [
  {
    id: "q1",
    pillar: "Position",
    text: "Is your resume formatted for Australian ATS?",
    options: [
      { label: "Yes", value: 10 },
      { label: "Not sure", value: 5 },
      { label: "No", value: 0 },
    ],
  },
  {
    id: "q2",
    pillar: "Position",
    text: "Does your LinkedIn headline name your exact target role?",
    options: [
      { label: "Yes", value: 10 },
      { label: "Not sure", value: 5 },
      { label: "No", value: 0 },
    ],
  },
  {
    id: "q3",
    pillar: "Position",
    text: "Can you tell your career story confidently in 60 seconds?",
    options: [
      { label: "Yes", value: 10 },
      { label: "Sort of", value: 5 },
      { label: "No", value: 0 },
    ],
  },
  {
    id: "q4",
    pillar: "Prove",
    text: "Do you have an Australian-relevant project, portfolio or case study a recruiter can see?",
    options: [
      { label: "Yes", value: 10 },
      { label: "No", value: 0 },
    ],
  },
  {
    id: "q5",
    pillar: "Prove",
    text: "Have you posted something on LinkedIn in the last 30 days that shows your thinking?",
    options: [
      { label: "Yes", value: 10 },
      { label: "No", value: 0 },
    ],
  },
  {
    id: "q6",
    pillar: "Prove",
    text: "Do you have a GitHub, Notion, Behance or portfolio URL on your profile?",
    options: [
      { label: "Yes", value: 10 },
      { label: "No", value: 0 },
    ],
  },
  {
    id: "q7",
    pillar: "Reach",
    text: "In the last 2 weeks, have you messaged a hiring manager directly (not applied cold)?",
    options: [
      { label: "Yes", value: 10 },
      { label: "No", value: 0 },
    ],
  },
  {
    id: "q8",
    pillar: "Reach",
    text: "Do you personally know 3+ people inside your target companies?",
    options: [
      { label: "Yes", value: 10 },
      { label: "No", value: 0 },
    ],
  },
  {
    id: "q9",
    pillar: "Convert",
    text: "Have you done a mock interview in the last 30 days?",
    options: [
      { label: "Yes", value: 10 },
      { label: "No", value: 0 },
    ],
  },
  {
    id: "q10",
    pillar: "Convert",
    text: 'Can you answer "tell me about yourself" using the STAR format?',
    options: [
      { label: "Yes", value: 10 },
      { label: "Sort of", value: 5 },
      { label: "No", value: 0 },
    ],
  },
];

// ─── Results data ─────────────────────────────────────────────────────────────

const PILLAR_CONFIG: Record<Pillar, { color: string; desc: string }> = {
  Position: {
    color: "#5b5bff",
    desc: "Resume, LinkedIn & career story",
  },
  Prove: {
    color: "#0ea5e9",
    desc: "Portfolio, projects & visibility",
  },
  Reach: {
    color: "#8b5cf6",
    desc: "Outreach, referrals & network",
  },
  Convert: {
    color: "#10b981",
    desc: "Interview readiness & storytelling",
  },
};

const DIAGNOSES: Record<Pillar, string> = {
  Position:
    "Your weakest stage is Position. Recruiters can't shortlist someone they can't decode. Your resume may not be passing ATS filters, and your LinkedIn isn't yet telling the right story for the Australian market.",
  Prove:
    "Your weakest stage is Prove. You have the experience — but it isn't visible yet. Australian recruiters want to see work, not just read about it. A portfolio, case study or active LinkedIn presence changes everything.",
  Reach:
    "Your weakest stage is Reach. You're competing with hundreds of cold applications instead of walking in through a referral. Direct outreach to hiring managers and building internal advocates is what actually opens doors.",
  Convert:
    "Your weakest stage is Convert. You're close — getting to interviews — but something in how you present yourself is costing you the offer. Structured storytelling and practice fix this faster than anything else.",
};

const ACTION_PLANS: Record<Pillar, [string, string, string]> = {
  Position: [
    "Reformat your resume for Australian ATS — lead with outcomes and metrics, not duties.",
    "Rewrite your LinkedIn headline with your exact target role and your strongest value proposition.",
    "Practice your 60-second career story until it's natural, specific and compelling.",
  ],
  Prove: [
    "Build one Australian-relevant case study or project — even a personal one counts.",
    "Post one piece of thinking on LinkedIn this week: an insight, a lesson or an honest opinion.",
    "Add a portfolio URL to both your LinkedIn profile and your resume.",
  ],
  Reach: [
    "Identify 10 hiring managers at your target companies on LinkedIn this week.",
    "Send 3 personalised connection requests with a genuine, specific message — not a template.",
    "Build a list of 5 people already inside your target companies you can ask for a coffee chat.",
  ],
  Convert: [
    "Do a mock interview with a friend or coach this week — record it and watch it back.",
    "Write out your STAR-format answer to “tell me about yourself” in under 90 seconds.",
    "Research your top 3 target companies deeply before your next interview: news, strategy, culture.",
  ],
};

type ScoreLabel = "Needs Work" | "Getting There" | "Strong Foundation" | "Job Ready";

function getScoreLabel(total: number): ScoreLabel {
  if (total < 40) return "Needs Work";
  if (total < 60) return "Getting There";
  if (total < 80) return "Strong Foundation";
  return "Job Ready";
}

function getScoreDescription(total: number): string {
  if (total < 40)
    return "Your profile has significant gaps that are likely filtering you out before a human ever sees your application. These are all fixable — but you need a clear plan.";
  if (total < 60)
    return "You have the fundamentals in place, but key gaps are holding back your progress. Targeted improvements in your weakest pillar will unlock momentum quickly.";
  if (total < 80)
    return "You're doing a lot right. A focused push on your weaker areas could move you from getting callbacks to getting offers.";
  return "You're well-positioned. If you're still not getting the results you want, the gaps are likely subtle — in messaging, targeting or interview technique.";
}

function getLabelColor(label: ScoreLabel): string {
  if (label === "Needs Work") return "#ef4444";
  if (label === "Getting There") return "#f59e0b";
  if (label === "Strong Foundation") return "#3b82f6";
  return "#10b981";
}

// ─── Score computation ────────────────────────────────────────────────────────

type PillarResult = { name: Pillar; score: number; max: number; pct: number };

function computeResults(answers: number[]) {
  const position = answers[0] + answers[1] + answers[2];
  const prove = answers[3] + answers[4] + answers[5];
  const reach = answers[6] + answers[7];
  const convert = answers[8] + answers[9];
  const total = position + prove + reach + convert;

  const pillars: PillarResult[] = [
    { name: "Position", score: position, max: 30, pct: Math.round((position / 30) * 100) },
    { name: "Prove", score: prove, max: 30, pct: Math.round((prove / 30) * 100) },
    { name: "Reach", score: reach, max: 20, pct: Math.round((reach / 20) * 100) },
    { name: "Convert", score: convert, max: 20, pct: Math.round((convert / 20) * 100) },
  ];

  const weakest = pillars.reduce((min, p) => (p.pct < min.pct ? p : min));

  return { total, pillars, weakest };
}

// ─── Animated counter ─────────────────────────────────────────────────────────

function useCountUp(target: number, duration = 1200) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const start = performance.now();
    function step(now: number) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }, [target, duration]);

  return count;
}

// ─── Visa options ─────────────────────────────────────────────────────────────

const VISA_OPTIONS = [
  "485 Graduate visa",
  "482 TSS (employer sponsored)",
  "189 / 190 Skilled",
  "Student visa",
  "Citizen or Permanent Resident",
  "Planning to move to Australia",
  "Other / Not sure",
];

// ─── Phase types ──────────────────────────────────────────────────────────────

type Phase = "intro" | "quiz" | "results";

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function ReadinessScorePage() {
  const [phase, setPhase] = useState<Phase>("intro");
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState<number[]>(Array(10).fill(-1));
  const [pendingIdx, setPendingIdx] = useState<number | null>(null);
  const [direction, setDirection] = useState(1);

  // Lead capture form state
  const [formName, setFormName] = useState("");
  const [formEmail, setFormEmail] = useState("");
  const [formWhatsapp, setFormWhatsapp] = useState("+61 ");
  const [formVisa, setFormVisa] = useState("");
  const [formRole, setFormRole] = useState("");
  const [formSubmitting, setFormSubmitting] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formError, setFormError] = useState("");

  const handleAnswer = useCallback(
    (optionIdx: number) => {
      if (pendingIdx !== null) return;
      const value = QUESTIONS[currentQ].options[optionIdx].value;
      setPendingIdx(optionIdx);

      setTimeout(() => {
        const next = [...answers];
        next[currentQ] = value;
        setAnswers(next);
        setPendingIdx(null);

        if (currentQ < QUESTIONS.length - 1) {
          setDirection(1);
          setCurrentQ((q) => q + 1);
        } else {
          setPhase("results");
        }
      }, 320);
    },
    [currentQ, answers, pendingIdx]
  );

  async function handleFormSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!formEmail || !formName || !formRole) {
      setFormError("Please fill in your name, email and target role.");
      return;
    }
    setFormError("");
    setFormSubmitting(true);

    const { total, pillars, weakest } = computeResults(answers);

    try {
      await fetch("/api/quiz-results", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formName,
          email: formEmail,
          whatsapp: formWhatsapp,
          visaType: formVisa,
          targetRole: formRole,
          totalScore: total,
          weakestPillar: weakest.name,
          pillars: Object.fromEntries(pillars.map((p) => [p.name, p.pct])),
          answers: Object.fromEntries(QUESTIONS.map((q, i) => [q.id, answers[i]])),
          source: "readiness_quiz",
          tags: ["source=readiness_quiz", `weakest=${weakest.name}`],
        }),
      });
    } catch {
      // non-blocking — still show success
    }

    setFormSubmitting(false);
    setFormSubmitted(true);
  }

  return (
    <div className="min-h-screen bg-paper">
      {/* Minimal nav */}
      <header className="sticky top-0 z-50 h-16 border-b border-ink/5 bg-paper/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-5 sm:px-6 md:px-10">
          <Link href="/">
            <Logo variant="navy" className="h-11 w-11" />
            <span className="sr-only">The Hiring Project</span>
          </Link>
          <Link
            href="/"
            className="flex items-center gap-1.5 text-sm font-medium text-ink/50 transition-colors hover:text-ink"
          >
            <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
              <path d="M10 3L5 8l5 5" />
            </svg>
            Back to home
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-2xl px-5 py-12 sm:px-6 sm:py-16 md:px-10">
        <AnimatePresence mode="wait">
          {phase === "intro" && (
            <IntroScreen key="intro" onStart={() => setPhase("quiz")} />
          )}
          {phase === "quiz" && (
            <QuizScreen
              key={`q-${currentQ}`}
              question={QUESTIONS[currentQ]}
              questionNumber={currentQ + 1}
              totalQuestions={QUESTIONS.length}
              pendingIdx={pendingIdx}
              direction={direction}
              onAnswer={handleAnswer}
            />
          )}
          {phase === "results" && (
            <ResultsScreen
              key="results"
              answers={answers}
              formName={formName}
              formEmail={formEmail}
              formWhatsapp={formWhatsapp}
              formVisa={formVisa}
              formRole={formRole}
              formSubmitting={formSubmitting}
              formSubmitted={formSubmitted}
              formError={formError}
              onNameChange={setFormName}
              onEmailChange={setFormEmail}
              onWhatsappChange={setFormWhatsapp}
              onVisaChange={setFormVisa}
              onRoleChange={setFormRole}
              onSubmit={handleFormSubmit}
              onRetake={() => {
                setAnswers(Array(10).fill(-1));
                setCurrentQ(0);
                setPhase("intro");
                setFormSubmitted(false);
              }}
            />
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}

// ─── Intro Screen ─────────────────────────────────────────────────────────────

function IntroScreen({ onStart }: { onStart: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -16 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="text-center"
    >
      {/* Score ring graphic */}
      <div className="mx-auto mb-8 flex h-32 w-32 items-center justify-center">
        <div className="relative h-32 w-32">
          <svg viewBox="0 0 128 128" className="h-32 w-32 -rotate-90">
            <circle cx="64" cy="64" r="52" fill="none" stroke="#e6e8ff" strokeWidth="8" />
            <circle
              cx="64"
              cy="64"
              r="52"
              fill="none"
              stroke="#5b5bff"
              strokeWidth="8"
              strokeDasharray={`${2 * Math.PI * 52 * 0.0} ${2 * Math.PI * 52}`}
              strokeLinecap="round"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-3xl font-bold text-cobalt">?</span>
            <span className="text-xs font-semibold text-ink/40">/100</span>
          </div>
        </div>
      </div>

      <p className="text-xs font-semibold uppercase tracking-widest text-cobalt">
        Job Readiness Score
      </p>
      <h1 className="mt-3 text-3xl font-bold tracking-tightest sm:text-4xl lg:text-5xl">
        Find out exactly where you stand.
      </h1>
      <p className="mx-auto mt-5 max-w-lg text-base leading-relaxed text-ink/60">
        10 questions across the 4 pillars of a successful Australian job search.
        Takes 2 minutes. Get a personalised gap report at the end — free.
      </p>

      <div className="mt-4 flex flex-wrap items-center justify-center gap-4 text-xs text-ink/40">
        <span className="flex items-center gap-1">
          <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none">
            <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.5" />
            <path d="M8 5v4M8 11v.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
          2 minutes
        </span>
        <span className="flex items-center gap-1">
          <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none">
            <path d="M6 8l2 2 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <rect x="2" y="2" width="12" height="12" rx="3" stroke="currentColor" strokeWidth="1.5" />
          </svg>
          10 questions
        </span>
        <span className="flex items-center gap-1">
          <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none">
            <path d="M8 1l1.9 3.8 4.2.6-3 2.9.7 4.1L8 10.4l-3.8 2 .7-4.2-3-2.9 4.2-.6L8 1z" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Free • No sign-up required
        </span>
      </div>

      <div className="mt-10">
        <button
          type="button"
          onClick={onStart}
          className="inline-flex items-center gap-2 rounded-full bg-navy px-10 py-4 text-base font-semibold tracking-tight text-white transition-colors hover:bg-navy-ink"
        >
          Start the quiz
          <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
            <path d="M3 8h10M9 4l4 4-4 4" />
          </svg>
        </button>
      </div>
    </motion.div>
  );
}

// ─── Quiz Screen ──────────────────────────────────────────────────────────────

const PILLAR_COLORS: Record<Pillar, string> = {
  Position: "text-cobalt bg-cobalt-pale",
  Prove: "text-sky-700 bg-sky-100",
  Reach: "text-purple-700 bg-purple-100",
  Convert: "text-emerald-700 bg-emerald-100",
};

function QuizScreen({
  question,
  questionNumber,
  totalQuestions,
  pendingIdx,
  direction,
  onAnswer,
}: {
  question: Question;
  questionNumber: number;
  totalQuestions: number;
  pendingIdx: number | null;
  direction: number;
  onAnswer: (idx: number) => void;
}) {
  const progress = ((questionNumber - 1) / totalQuestions) * 100;

  return (
    <motion.div
      initial={{ opacity: 0, x: direction * 40 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: direction * -40 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
    >
      {/* Progress */}
      <div className="mb-10">
        <div className="mb-2 flex items-center justify-between text-xs font-medium text-ink/40">
          <span>
            {questionNumber} of {totalQuestions}
          </span>
          <span
            className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${PILLAR_COLORS[question.pillar]}`}
          >
            {question.pillar}
          </span>
        </div>
        <div className="h-1.5 w-full overflow-hidden rounded-full bg-ink/8">
          <motion.div
            className="h-full rounded-full bg-cobalt"
            initial={{ width: `${((questionNumber - 2) / totalQuestions) * 100}%` }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          />
        </div>
      </div>

      {/* Question */}
      <h2 className="text-2xl font-bold tracking-tightest sm:text-3xl">{question.text}</h2>

      {/* Options */}
      <div className="mt-8 flex flex-col gap-3">
        {question.options.map((option, idx) => {
          const isPending = pendingIdx === idx;
          const isDisabled = pendingIdx !== null && !isPending;

          return (
            <motion.button
              key={option.label}
              type="button"
              onClick={() => onAnswer(idx)}
              disabled={pendingIdx !== null}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.06, duration: 0.3 }}
              className={`w-full rounded-card border-2 px-6 py-4 text-left text-base font-semibold transition-all ${
                isPending
                  ? "border-cobalt bg-cobalt text-white shadow-[0_0_0_4px_rgba(91,91,255,0.15)]"
                  : isDisabled
                    ? "border-ink/8 bg-card opacity-40"
                    : "border-ink/10 bg-card text-ink hover:border-cobalt/40 hover:bg-cobalt-pale/40"
              }`}
            >
              {option.label}
            </motion.button>
          );
        })}
      </div>
    </motion.div>
  );
}

// ─── Results Screen ───────────────────────────────────────────────────────────

function ResultsScreen({
  answers,
  formName, formEmail, formWhatsapp, formVisa, formRole,
  formSubmitting, formSubmitted, formError,
  onNameChange, onEmailChange, onWhatsappChange, onVisaChange, onRoleChange,
  onSubmit, onRetake,
}: {
  answers: number[];
  formName: string; formEmail: string; formWhatsapp: string; formVisa: string; formRole: string;
  formSubmitting: boolean; formSubmitted: boolean; formError: string;
  onNameChange: (v: string) => void; onEmailChange: (v: string) => void;
  onWhatsappChange: (v: string) => void; onVisaChange: (v: string) => void;
  onRoleChange: (v: string) => void;
  onSubmit: (e: React.FormEvent) => void;
  onRetake: () => void;
}) {
  const { total, pillars, weakest } = computeResults(answers);
  const label = getScoreLabel(total);
  const description = getScoreDescription(total);
  const labelColor = getLabelColor(label);
  const displayScore = useCountUp(total, 1400);

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      {/* Score */}
      <div className="mb-10 text-center">
        <p className="text-xs font-semibold uppercase tracking-widest text-cobalt">Your result</p>
        <div className="mt-4 flex items-end justify-center gap-2">
          <span className="text-7xl font-bold tracking-tightest sm:text-8xl">{displayScore}</span>
          <span className="mb-3 text-2xl font-semibold text-ink/30">/100</span>
        </div>
        <span
          className="mt-2 inline-block rounded-full px-4 py-1.5 text-sm font-semibold"
          style={{ backgroundColor: `${labelColor}18`, color: labelColor }}
        >
          {label}
        </span>
        <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-ink/60">{description}</p>
      </div>

      {/* Pillar breakdown */}
      <div className="mb-10 rounded-card-lg bg-card p-6 shadow-card">
        <h3 className="mb-5 text-sm font-semibold uppercase tracking-widest text-ink/40">
          Pillar breakdown
        </h3>
        <div className="flex flex-col gap-4">
          {pillars.map((p, i) => {
            const isWeakest = p.name === weakest.name;
            const barColor = PILLAR_CONFIG[p.name].color;

            return (
              <div key={p.name}>
                <div className="mb-1.5 flex items-center justify-between text-sm">
                  <span className="flex items-center gap-2 font-semibold text-ink">
                    {p.name}
                    {isWeakest && (
                      <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-amber-700">
                        Focus here
                      </span>
                    )}
                  </span>
                  <span className="font-semibold" style={{ color: barColor }}>
                    {p.pct}%
                  </span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-ink/8">
                  <motion.div
                    className="h-full rounded-full"
                    style={{ backgroundColor: barColor }}
                    initial={{ width: 0 }}
                    animate={{ width: `${p.pct}%` }}
                    transition={{ duration: 0.8, delay: 0.3 + i * 0.1, ease: "easeOut" }}
                  />
                </div>
                <p className="mt-1 text-xs text-ink/40">{PILLAR_CONFIG[p.name].desc}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Diagnosis */}
      <div className="mb-6 rounded-card-lg border-l-4 border-cobalt bg-cobalt-pale/40 p-6">
        <p className="text-sm font-semibold text-cobalt">Your diagnosis</p>
        <p className="mt-2 text-sm leading-relaxed text-ink/80">{DIAGNOSES[weakest.name]}</p>
      </div>

      {/* 3-step plan */}
      <div className="mb-10">
        <h3 className="mb-4 text-sm font-semibold uppercase tracking-widest text-ink/40">
          Your 3-step action plan
        </h3>
        <div className="flex flex-col gap-3">
          {ACTION_PLANS[weakest.name].map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6 + i * 0.1, duration: 0.4 }}
              className="flex gap-4 rounded-card border border-ink/8 bg-card p-4"
            >
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-cobalt text-xs font-bold text-white">
                {i + 1}
              </span>
              <p className="text-sm leading-relaxed text-ink/80">{step}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Primary CTA */}
      <div className="mb-10 overflow-hidden rounded-card-lg bg-navy p-8 text-center text-white sm:p-10">
        <p className="text-xs font-semibold uppercase tracking-widest text-white/50">
          Ready to fix it?
        </p>
        <h3 className="mt-3 text-2xl font-bold tracking-tightest sm:text-3xl">
          Book a free 30-minute call
        </h3>
        <p className="mx-auto mt-3 max-w-sm text-sm text-white/70">
          Bring your score. We'll walk through your gaps and build a plan together — no cost, no pressure.
        </p>
        <a
          href={calendlyUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-8 py-3.5 text-sm font-semibold text-navy transition-colors hover:bg-white/90"
        >
          Book my free call
          <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
            <path d="M3 8h10M9 4l4 4-4 4" />
          </svg>
        </a>
      </div>

      {/* Lead capture form */}
      <div className="mb-8 rounded-card-lg border border-ink/8 bg-card p-6 sm:p-8">
        <h3 className="text-base font-bold tracking-tightest">
          Get the full gap report by email
        </h3>
        <p className="mt-1.5 text-sm text-ink/60">
          We'll send your score breakdown, diagnosis and action plan as a PDF — plus a few extra resources for your weakest pillar.
        </p>

        {formSubmitted ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mt-6 rounded-card bg-cobalt-pale px-5 py-4 text-center"
          >
            <p className="text-sm font-semibold text-cobalt">
              ✓ Report on its way! Check your inbox.
            </p>
          </motion.div>
        ) : (
          <form onSubmit={onSubmit} className="mt-5 flex flex-col gap-3">
            <div className="grid gap-3 sm:grid-cols-2">
              <input
                type="text"
                placeholder="First name"
                value={formName}
                onChange={(e) => onNameChange(e.target.value)}
                required
                className="rounded-card border border-ink/10 bg-paper px-4 py-3 text-sm font-medium text-ink placeholder:text-ink/30 focus:border-cobalt focus:outline-none"
              />
              <input
                type="email"
                placeholder="Email address"
                value={formEmail}
                onChange={(e) => onEmailChange(e.target.value)}
                required
                className="rounded-card border border-ink/10 bg-paper px-4 py-3 text-sm font-medium text-ink placeholder:text-ink/30 focus:border-cobalt focus:outline-none"
              />
            </div>
            <input
              type="tel"
              placeholder="WhatsApp number (optional)"
              value={formWhatsapp}
              onChange={(e) => onWhatsappChange(e.target.value)}
              className="rounded-card border border-ink/10 bg-paper px-4 py-3 text-sm font-medium text-ink placeholder:text-ink/30 focus:border-cobalt focus:outline-none"
            />
            <select
              value={formVisa}
              onChange={(e) => onVisaChange(e.target.value)}
              className="rounded-card border border-ink/10 bg-paper px-4 py-3 text-sm font-medium text-ink focus:border-cobalt focus:outline-none"
            >
              <option value="" disabled>
                Visa / residency status
              </option>
              {VISA_OPTIONS.map((v) => (
                <option key={v} value={v}>
                  {v}
                </option>
              ))}
            </select>
            <input
              type="text"
              placeholder="Target role or industry"
              value={formRole}
              onChange={(e) => onRoleChange(e.target.value)}
              required
              className="rounded-card border border-ink/10 bg-paper px-4 py-3 text-sm font-medium text-ink placeholder:text-ink/30 focus:border-cobalt focus:outline-none"
            />

            {formError && (
              <p className="text-xs font-medium text-red-600">{formError}</p>
            )}

            <button
              type="submit"
              disabled={formSubmitting}
              className="mt-1 w-full rounded-full bg-cobalt py-3.5 text-sm font-semibold text-white transition-colors hover:bg-cobalt-hover disabled:opacity-60"
            >
              {formSubmitting ? "Sending…" : "Email me the full report"}
            </button>
            <p className="text-center text-xs text-ink/30">
              No spam. Unsubscribe any time.
            </p>
          </form>
        )}
      </div>

      {/* Retake */}
      <div className="text-center">
        <button
          type="button"
          onClick={onRetake}
          className="text-sm text-ink/40 underline underline-offset-4 transition-colors hover:text-ink/70"
        >
          Retake the quiz
        </button>
      </div>
    </motion.div>
  );
}
