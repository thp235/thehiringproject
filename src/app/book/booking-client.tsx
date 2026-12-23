"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Logo } from "@/components/ui/logo";
import { placementLogos, contactEmail, contactPhone } from "@/data/content";

const GOOGLE_CAL_URL = "https://calendar.app.google/4tQ6ZzT4izD16UzC7";

// ─── Types ────────────────────────────────────────────────────────────────────

interface FormData {
  name: string;
  email: string;
  dialCode: string;
  phone: string;
  city: string;
  q1: string;
  q2: string;
  q3: string;
  q3Other: string;
  q4: string;
  q5: string;
  q6: string;
  q7: string;
}

const EMPTY_FORM: FormData = {
  name: "", email: "", dialCode: "+61", phone: "", city: "",
  q1: "", q2: "", q3: "", q3Other: "", q4: "", q5: "", q6: "", q7: "",
};

const STORAGE_KEY = "thp_book_form";

// ─── Dial codes ───────────────────────────────────────────────────────────────

const DIAL_CODES = [
  { code: "+61", country: "Australia", flag: "🇦🇺" },
  { code: "+91", country: "India", flag: "🇮🇳" },
  { code: "+977", country: "Nepal", flag: "🇳🇵" },
  { code: "+84", country: "Vietnam", flag: "🇻🇳" },
  { code: "+63", country: "Philippines", flag: "🇵🇭" },
  { code: "+44", country: "United Kingdom", flag: "🇬🇧" },
  { code: "+1", country: "United States", flag: "🇺🇸" },
  { code: "+64", country: "New Zealand", flag: "🇳🇿" },
  { code: "+65", country: "Singapore", flag: "🇸🇬" },
  { code: "+60", country: "Malaysia", flag: "🇲🇾" },
  { code: "+62", country: "Indonesia", flag: "🇮🇩" },
  { code: "+66", country: "Thailand", flag: "🇹🇭" },
  { code: "+86", country: "China", flag: "🇨🇳" },
  { code: "+82", country: "South Korea", flag: "🇰🇷" },
  { code: "+81", country: "Japan", flag: "🇯🇵" },
  { code: "+92", country: "Pakistan", flag: "🇵🇰" },
  { code: "+880", country: "Bangladesh", flag: "🇧🇩" },
  { code: "+94", country: "Sri Lanka", flag: "🇱🇰" },
  { code: "+971", country: "UAE", flag: "🇦🇪" },
  { code: "+966", country: "Saudi Arabia", flag: "🇸🇦" },
  { code: "+27", country: "South Africa", flag: "🇿🇦" },
  { code: "+234", country: "Nigeria", flag: "🇳🇬" },
  { code: "+33", country: "France", flag: "🇫🇷" },
  { code: "+49", country: "Germany", flag: "🇩🇪" },
  { code: "+55", country: "Brazil", flag: "🇧🇷" },
  { code: "+1", country: "Canada", flag: "🇨🇦" },
];

// ─── Analytics helpers ────────────────────────────────────────────────────────

function pushEvent(eventName: string, params?: Record<string, string>) {
  if (typeof window === "undefined") return;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const w = window as any;
  w.dataLayer = w.dataLayer || [];
  w.dataLayer.push({ event: eventName, ...params });
  if (w.fbq) {
    if (eventName === "booking_lead_captured") w.fbq("track", "Lead");
    if (eventName === "booking_completed") w.fbq("track", "Schedule");
  }
}

// ─── Animated logo marquee ────────────────────────────────────────────────────

function LogoMarquee() {
  // duplicate for seamless loop
  const row1 = [...placementLogos, ...placementLogos];
  const row2 = [...placementLogos, ...placementLogos];

  return (
    <div className="overflow-hidden py-2">
      {/* Row 1 — scrolls left */}
      <div className="mb-5 overflow-hidden">
        <motion.div
          className="flex gap-5"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 28, ease: "linear", repeat: Infinity }}
          style={{ width: "max-content" }}
        >
          {row1.map((logo, i) => (
            <LogoCard key={`r1-${logo.id}-${i}`} logo={logo} />
          ))}
        </motion.div>
      </div>

      {/* Row 2 — scrolls right */}
      <div className="overflow-hidden">
        <motion.div
          className="flex gap-5"
          animate={{ x: ["-50%", "0%"] }}
          transition={{ duration: 32, ease: "linear", repeat: Infinity }}
          style={{ width: "max-content" }}
        >
          {row2.map((logo, i) => (
            <LogoCard key={`r2-${logo.id}-${i}`} logo={logo} />
          ))}
        </motion.div>
      </div>
    </div>
  );
}

function LogoCard({ logo }: { logo: { id: string; name: string; image: string } }) {
  return (
    <div className="flex h-20 w-44 shrink-0 items-center justify-center rounded-2xl border border-ink/8 bg-white px-6 shadow-sm transition-shadow hover:shadow-md">
      <Image
        src={logo.image}
        alt={logo.name}
        width={120}
        height={48}
        className="h-10 w-auto max-w-[120px] object-contain"
      />
    </div>
  );
}

// ─── PhoneInput ───────────────────────────────────────────────────────────────

function PhoneInput({
  dialCode, phone, onDialCodeChange, onPhoneChange,
}: {
  dialCode: string; phone: string;
  onDialCodeChange: (v: string) => void;
  onPhoneChange: (v: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const ref = useRef<HTMLDivElement>(null);
  const selected = DIAL_CODES.find((d) => d.code === dialCode) ?? DIAL_CODES[0];
  const filtered = search
    ? DIAL_CODES.filter((d) => d.country.toLowerCase().includes(search.toLowerCase()) || d.code.includes(search))
    : DIAL_CODES;

  useEffect(() => {
    if (!open) return;
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) { setOpen(false); setSearch(""); }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [open]);

  return (
    <div className="flex gap-2">
      <div ref={ref} className="relative shrink-0">
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          className="flex h-full min-w-[90px] items-center gap-1.5 rounded-xl border border-ink/10 bg-white px-3 py-3.5 text-sm font-medium text-ink transition-colors hover:border-cobalt/40 focus:border-cobalt focus:outline-none focus:ring-2 focus:ring-cobalt/10"
        >
          <span className="text-base">{selected.flag}</span>
          <span className="font-mono text-xs">{selected.code}</span>
          <svg viewBox="0 0 12 12" className="ml-auto h-3 w-3 text-ink/30" fill="none">
            <path d="M2 4l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        {open && (
          <div className="absolute left-0 top-full z-50 mt-1.5 w-64 overflow-hidden rounded-xl border border-ink/10 bg-white shadow-xl">
            <div className="border-b border-ink/8 p-2">
              <input type="text" placeholder="Search country…" value={search}
                onChange={(e) => setSearch(e.target.value)} autoFocus
                className="w-full rounded-lg bg-paper px-3 py-2 text-xs text-ink placeholder:text-ink/30 focus:outline-none" />
            </div>
            <ul className="max-h-52 overflow-y-auto py-1">
              {filtered.map((d, i) => (
                <li key={`${d.code}-${d.country}-${i}`}>
                  <button type="button" onClick={() => { onDialCodeChange(d.code); setOpen(false); setSearch(""); }}
                    className={`flex w-full items-center gap-3 px-3 py-2 text-xs transition-colors hover:bg-cobalt/5 ${d.code === dialCode && d.country === selected.country ? "bg-cobalt/5 font-semibold text-cobalt" : "text-ink/80"}`}>
                    <span className="w-5 text-base">{d.flag}</span>
                    <span className="flex-1">{d.country}</span>
                    <span className="font-mono text-ink/40">{d.code}</span>
                  </button>
                </li>
              ))}
              {!filtered.length && <li className="px-4 py-3 text-xs text-ink/40">No results</li>}
            </ul>
          </div>
        )}
      </div>
      <input type="tel" placeholder="WhatsApp number" value={phone} onChange={(e) => onPhoneChange(e.target.value)}
        required autoComplete="tel-national"
        className="min-w-0 flex-1 rounded-xl border border-ink/10 bg-white px-4 py-3.5 text-sm font-medium text-ink placeholder:text-ink/30 focus:border-cobalt focus:outline-none focus:ring-2 focus:ring-cobalt/10" />
    </div>
  );
}

// ─── Radio group ──────────────────────────────────────────────────────────────

function RadioGroup({ name, options, value, onChange }: {
  name: string; options: string[]; value: string; onChange: (v: string) => void;
}) {
  return (
    <div className="flex flex-col gap-2.5">
      {options.map((opt) => (
        <label key={opt} className={`flex cursor-pointer items-center gap-3 rounded-xl border-2 px-4 py-3.5 text-sm font-medium transition-all ${value === opt ? "border-cobalt bg-cobalt/5 text-cobalt" : "border-ink/10 bg-white text-ink hover:border-cobalt/30"}`}>
          <input type="radio" name={name} value={opt} checked={value === opt} onChange={() => onChange(opt)} className="sr-only" />
          <span className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border-2 transition-all ${value === opt ? "border-cobalt" : "border-ink/20"}`}>
            {value === opt && <span className="h-2 w-2 rounded-full bg-cobalt" />}
          </span>
          {opt}
        </label>
      ))}
    </div>
  );
}

// ─── Success screen ───────────────────────────────────────────────────────────

function SuccessScreen({ name }: { name: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="mt-8 text-center"
    >
      {/* Animated checkmark */}
      <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-cobalt/10">
        <motion.svg
          viewBox="0 0 40 40"
          className="h-10 w-10"
          fill="none"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
        >
          <motion.path
            d="M10 20l7 7 13-14"
            stroke="#5b5bff"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          />
        </motion.svg>
      </div>

      <h3 className="text-2xl font-bold tracking-tight text-navy sm:text-3xl">
        You&rsquo;re one step away, {name.split(" ")[0]}.
      </h3>
      <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-ink/60">
        Your details are saved. Click below to pick a time — the whole thing takes under 60 seconds.
      </p>

      <a
        href={GOOGLE_CAL_URL}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => pushEvent("booking_completed", { form_name: "booking_page" })}
        className="mt-8 inline-flex items-center gap-3 rounded-full bg-cobalt px-10 py-4 text-sm font-semibold text-white shadow-lg shadow-cobalt/25 transition-all hover:scale-[1.02] hover:bg-cobalt/90 hover:shadow-cobalt/35 active:scale-100"
      >
        <svg viewBox="0 0 20 20" className="h-5 w-5" fill="none">
          <rect x="2" y="4" width="16" height="14" rx="2" stroke="currentColor" strokeWidth="1.5" />
          <path d="M2 8h16M7 2v4M13 2v4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
        Pick your time on Google Calendar
        <svg viewBox="0 0 16 16" className="h-4 w-4 opacity-70" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
          <path d="M3 8h10M9 4l4 4-4 4" />
        </svg>
      </a>

      <p className="mt-4 text-xs text-ink/30">
        Opens in a new tab &nbsp;·&nbsp; Free 30-minute call &nbsp;·&nbsp; No credit card needed
      </p>

      <div className="mt-10 grid gap-4 text-left sm:grid-cols-3">
        {[
          { icon: "📅", label: "Get a calendar invite instantly" },
          { icon: "💬", label: "WhatsApp reminder 24 hrs before" },
          { icon: "🎯", label: "Walk in knowing we've read your profile" },
        ].map((item) => (
          <div key={item.label} className="flex items-start gap-3 rounded-2xl border border-ink/8 bg-paper p-4">
            <span className="text-xl">{item.icon}</span>
            <p className="text-xs font-medium leading-relaxed text-ink/70">{item.label}</p>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

// ─── Main component ───────────────────────────────────────────────────────────

export function BookingClient() {
  const [form, setFormState] = useState<FormData>(EMPTY_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({});
  const [submitted, setSubmitted] = useState(false);
  const formStartedRef = useRef(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) setFormState(JSON.parse(saved));
    } catch { /* ignore */ }
  }, []);

  const setForm = useCallback((updater: (prev: FormData) => FormData) => {
    setFormState((prev) => {
      const next = updater(prev);
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(next)); } catch { /* ignore */ }
      return next;
    });
  }, []);

  function field<K extends keyof FormData>(key: K) {
    return (value: FormData[K]) => {
      setForm((p) => ({ ...p, [key]: value }));
      if (errors[key]) setErrors((e) => { const n = { ...e }; delete n[key]; return n; });
      if (!formStartedRef.current) {
        formStartedRef.current = true;
        pushEvent("form_start", { form_name: "booking_page" });
      }
    };
  }

  const REQUIRED_KEYS: (keyof FormData)[] = ["name", "email", "phone", "city", "q1", "q2", "q3", "q4", "q5", "q6", "q7"];
  const filled = REQUIRED_KEYS.filter((k) => {
    if (k === "q3") return form.q3 && (form.q3 !== "Other" || form.q3Other.trim());
    return String(form[k]).trim() !== "";
  }).length;
  const progress = Math.round((filled / REQUIRED_KEYS.length) * 100);

  function validate(): boolean {
    const e: typeof errors = {};
    if (!form.name.trim()) e.name = "Please enter your name.";
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "Please enter a valid email.";
    if (!form.phone.trim()) e.phone = "Please enter your WhatsApp number.";
    if (!form.city.trim()) e.city = "Please enter your city.";
    if (!form.q1) e.q1 = "Please select an option.";
    if (!form.q2) e.q2 = "Please select your visa type.";
    if (!form.q3) e.q3 = "Please select your field.";
    if (form.q3 === "Other" && !form.q3Other.trim()) e.q3Other = "Please describe your field.";
    if (!form.q4) e.q4 = "Please select your experience level.";
    if (!form.q5) e.q5 = "Please select an option.";
    if (!form.q6) e.q6 = "Please select an option.";
    if (!form.q7) e.q7 = "Please select an option.";
    setErrors(e);
    if (Object.keys(e).length) {
      const firstKey = Object.keys(e)[0];
      document.getElementById(`field-${firstKey}`)?.scrollIntoView({ behavior: "smooth", block: "center" });
    }
    return Object.keys(e).length === 0;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    pushEvent("booking_lead_captured", { form_name: "booking_page" });
    localStorage.removeItem(STORAGE_KEY);
    setSubmitted(true);
  }

  return (
    <div className="min-h-screen bg-white">
      {/* ── Minimal header ── */}
      <header className="sticky top-0 z-50 border-b border-ink/5 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-5 sm:px-6 md:px-10">
          <span aria-label="The Hiring Project">
            <Logo variant="navy" className="h-11 w-11" />
          </span>
          <a
            href="#book"
            className="rounded-full border border-cobalt/30 px-5 py-2 text-xs font-semibold text-cobalt transition-colors hover:bg-cobalt hover:text-white"
          >
            Book free call
          </a>
        </div>
      </header>

      <main>
        {/* ── Hero ── */}
        <section className="relative overflow-hidden bg-navy px-5 py-24 text-center sm:px-6 sm:py-32 md:px-10">
          {/* Background glow */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            <div className="absolute left-1/2 top-0 h-[500px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cobalt/20 blur-[120px]" />
          </div>

          <div className="relative mx-auto max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-cobalt/30 bg-cobalt/10 px-4 py-1.5 text-xs font-semibold tracking-widest text-cobalt">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-cobalt" />
                FREE 30-MINUTE CAREER AUDIT
              </span>

              <h1 className="mt-6 text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[64px]">
                Find out exactly why<br />
                <span className="text-cobalt">you&rsquo;re not getting callbacks.</span>
              </h1>

              <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-white/65">
                In 30 minutes, your coach reviews your resume, LinkedIn, and application strategy live — and gives you an honest answer on what&rsquo;s blocking you.
              </p>

              <div className="mt-4 flex flex-wrap items-center justify-center gap-4 text-sm text-white/40">
                <span className="flex items-center gap-1.5">
                  <svg viewBox="0 0 14 14" className="h-3.5 w-3.5 text-cobalt" fill="currentColor"><path d="M7 0a7 7 0 100 14A7 7 0 007 0zm3.03 5.47l-3.5 3.5a.75.75 0 01-1.06 0l-1.5-1.5a.75.75 0 011.06-1.06l.97.97 2.97-2.97a.75.75 0 011.06 1.06z" /></svg>
                  No pitch
                </span>
                <span className="flex items-center gap-1.5">
                  <svg viewBox="0 0 14 14" className="h-3.5 w-3.5 text-cobalt" fill="currentColor"><path d="M7 0a7 7 0 100 14A7 7 0 007 0zm3.03 5.47l-3.5 3.5a.75.75 0 01-1.06 0l-1.5-1.5a.75.75 0 011.06-1.06l.97.97 2.97-2.97a.75.75 0 011.06 1.06z" /></svg>
                  No pressure
                </span>
                <span className="flex items-center gap-1.5">
                  <svg viewBox="0 0 14 14" className="h-3.5 w-3.5 text-cobalt" fill="currentColor"><path d="M7 0a7 7 0 100 14A7 7 0 007 0zm3.03 5.47l-3.5 3.5a.75.75 0 01-1.06 0l-1.5-1.5a.75.75 0 011.06-1.06l.97.97 2.97-2.97a.75.75 0 011.06 1.06z" /></svg>
                  100% free
                </span>
              </div>

              <a
                href="#book"
                className="mt-10 inline-flex items-center gap-2.5 rounded-full bg-cobalt px-9 py-4 text-sm font-semibold text-white shadow-xl shadow-cobalt/30 transition-all hover:scale-[1.03] hover:bg-cobalt/90 active:scale-100"
              >
                Grab your free time slot
                <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <path d="M8 3v10M4 9l4 4 4-4" />
                </svg>
              </a>
            </motion.div>
          </div>
        </section>

        {/* ── Logo marquee ── */}
        <section className="bg-paper py-10">
          <p className="mb-6 text-center text-xs font-semibold uppercase tracking-widest text-ink/35">
            200+ internationals now hold roles at
          </p>
          <LogoMarquee />
        </section>

        {/* ── Stats bar ── */}
        <section className="border-y border-ink/5 bg-white px-5 py-10 sm:px-6 md:px-10">
          <div className="mx-auto grid max-w-4xl grid-cols-2 gap-6 sm:grid-cols-4">
            {[
              { n: "200+", label: "Internationals helped" },
              { n: "14+", label: "Industries covered" },
              { n: "30 min", label: "Audit, 100% free" },
              { n: "3–8 wks", label: "Avg. time to first offer" },
            ].map((s) => (
              <div key={s.n} className="text-center">
                <p className="text-3xl font-bold tracking-tight text-navy">{s.n}</p>
                <p className="mt-1 text-xs text-ink/50">{s.label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── What to expect ── */}
        <section className="px-5 py-16 sm:px-6 sm:py-20 md:px-10">
          <div className="mx-auto max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-cobalt">What happens on the call</p>
            <h2 className="mt-3 text-2xl font-bold tracking-tight text-navy sm:text-3xl">
              30 minutes. No fluff. Real answers.
            </h2>
            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {[
                { n: "01", title: "Live profile review", body: "Resume, LinkedIn, how you're applying — we look at it all in real time." },
                { n: "02", title: "Name the blockers", body: "We tell you the 1–3 specific things costing you callbacks in your situation." },
                { n: "03", title: "Honest answer", body: "Whether we can help, or whether you'd be better served elsewhere." },
              ].map((item) => (
                <div key={item.n} className="rounded-2xl border border-ink/8 bg-paper p-6">
                  <span className="font-mono text-xs font-bold text-cobalt">{item.n}</span>
                  <p className="mt-3 font-semibold text-navy">{item.title}</p>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink/60">{item.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Qualifying form ── */}
        <section id="book" className="scroll-mt-16 bg-paper px-5 py-16 sm:px-6 sm:py-20 md:px-10">
          <div className="mx-auto max-w-2xl">
            <AnimatePresence mode="wait">
              {!submitted ? (
                <motion.div key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, y: -10 }}>
                  <p className="inline-flex items-center gap-2 rounded-full bg-cobalt/10 px-3 py-1 text-xs font-semibold text-cobalt">
                    Step 1 of 2 &nbsp;·&nbsp; Takes 60 seconds
                  </p>
                  <h2 className="mt-4 text-2xl font-bold tracking-tight text-navy sm:text-3xl">
                    Tell us about your situation.
                  </h2>
                  <p className="mt-2 text-sm text-ink/55">
                    Your coach reads this before the call so you spend zero time on background — only solutions.
                  </p>

                  {/* Progress */}
                  <div className="mt-6">
                    <div className="mb-1.5 flex items-center justify-between text-xs text-ink/40">
                      <span>{filled} of {REQUIRED_KEYS.length} complete</span>
                      <span className="font-semibold text-cobalt">{progress}%</span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-ink/8">
                      <motion.div
                        className="h-full rounded-full bg-cobalt"
                        animate={{ width: `${progress}%` }}
                        transition={{ duration: 0.4, ease: "easeOut" }}
                      />
                    </div>
                  </div>

                  <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-8">
                    {/* Contact fields */}
                    <div className="rounded-2xl border border-ink/8 bg-white p-6 shadow-sm">
                      <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-ink/40">Your details</p>
                      <div className="grid gap-4 sm:grid-cols-2">
                        <FormField id="field-name" label="Full name" error={errors.name}>
                          <input id="field-name" type="text" placeholder="Full name" value={form.name}
                            onChange={(e) => field("name")(e.target.value)} autoComplete="name" maxLength={60}
                            className={inputClass(!!errors.name)} />
                        </FormField>
                        <FormField id="field-email" label="Email" error={errors.email}>
                          <input id="field-email" type="email" placeholder="Email address" value={form.email}
                            onChange={(e) => field("email")(e.target.value)} autoComplete="email"
                            className={inputClass(!!errors.email)} />
                        </FormField>
                      </div>
                      <div className="mt-4 grid gap-4 sm:grid-cols-2">
                        <FormField id="field-phone" label="WhatsApp number" error={errors.phone}>
                          <PhoneInput dialCode={form.dialCode} phone={form.phone}
                            onDialCodeChange={field("dialCode")} onPhoneChange={field("phone")} />
                        </FormField>
                        <FormField id="field-city" label="City (Australia or current)" error={errors.city}>
                          <input id="field-city" type="text" placeholder="e.g. Melbourne, Sydney" value={form.city}
                            onChange={(e) => field("city")(e.target.value)} autoComplete="address-level2"
                            className={inputClass(!!errors.city)} />
                        </FormField>
                      </div>
                    </div>

                    {/* Q1 */}
                    <QuestionBlock n="1" question="Are you currently in Australia?" error={errors.q1} id="field-q1">
                      <RadioGroup name="q1" value={form.q1} onChange={field("q1")} options={["Yes, I'm in Australia", "Not yet, I'm planning to move", "I was in Australia but currently offshore"]} />
                      {form.q1 === "Not yet, I'm planning to move" && (
                        <div className="mt-3 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs text-amber-800">
                          Our program works best once you&rsquo;re in Australia with activated work rights. You&rsquo;re welcome to book, but we&rsquo;ll be upfront about timing.
                        </div>
                      )}
                    </QuestionBlock>

                    {/* Q2 */}
                    <QuestionBlock n="2" question="Which visa do you hold (or plan to hold)?" error={errors.q2} id="field-q2">
                      <RadioGroup name="q2" value={form.q2} onChange={field("q2")} options={["485 Graduate (post-study work)", "482 TSS (employer sponsored)", "189 / 190 Skilled Independent / Nominated", "Student visa (500)", "Partner visa (820 / 309)", "PR / Citizen", "Other"]} />
                    </QuestionBlock>

                    {/* Q3 */}
                    <QuestionBlock n="3" question="What's your field or target role?" error={errors.q3 || errors.q3Other} id="field-q3">
                      <select value={form.q3} onChange={(e) => field("q3")(e.target.value)}
                        className={`w-full ${inputClass(!!errors.q3)}`}>
                        <option value="" disabled>Select your field…</option>
                        {["Technology / Software", "Data / Analytics / AI", "Finance / Accounting", "Engineering", "Marketing / Growth", "Business / Operations / Consulting", "Healthcare", "Government / Policy", "Other"].map((o) => (
                          <option key={o} value={o}>{o}</option>
                        ))}
                      </select>
                      {form.q3 === "Other" && (
                        <input type="text" placeholder="Describe your field or target role" value={form.q3Other}
                          onChange={(e) => field("q3Other")(e.target.value)}
                          className={`mt-2 w-full ${inputClass(!!errors.q3Other)}`} />
                      )}
                    </QuestionBlock>

                    {/* Q4 */}
                    <QuestionBlock n="4" question="How many years of professional experience do you have?" error={errors.q4} id="field-q4">
                      <RadioGroup name="q4" value={form.q4} onChange={field("q4")} options={["0–1 year", "1–3 years", "3–5 years", "5–8 years", "8+ years"]} />
                    </QuestionBlock>

                    {/* Q5 */}
                    <QuestionBlock n="5" question="What happens when you apply right now?" error={errors.q5} id="field-q5">
                      <RadioGroup name="q5" value={form.q5} onChange={field("q5")} options={["No replies at all", "A few screening calls, but nothing progresses", "Interviews but never the offer", "I've only sent a handful of applications so far"]} />
                    </QuestionBlock>

                    {/* Q6 */}
                    <QuestionBlock n="6" question="How soon do you want to start fixing this?" error={errors.q6} id="field-q6">
                      <RadioGroup name="q6" value={form.q6} onChange={field("q6")} options={["Right now — this week", "Within the next month", "Within the next 3 months", "Just exploring for now"]} />
                    </QuestionBlock>

                    {/* Q7 */}
                    <QuestionBlock n="7" question="If the fit is right, could you invest in paid support?" error={errors.q7} id="field-q7">
                      <RadioGroup name="q7" value={form.q7} onChange={field("q7")} options={["Yes, in full", "Yes, with a payment plan", "Not right now", "Depends on what's offered"]} />
                    </QuestionBlock>

                    <button type="submit"
                      className="w-full rounded-full bg-cobalt py-4 text-sm font-semibold text-white shadow-lg shadow-cobalt/25 transition-all hover:scale-[1.02] hover:bg-cobalt/90 active:scale-100">
                      Continue — pick your time slot →
                    </button>
                    <p className="text-center text-xs text-ink/30">Your answers save automatically. No spam, ever.</p>
                  </form>
                </motion.div>
              ) : (
                <SuccessScreen name={form.name} />
              )}
            </AnimatePresence>
          </div>
        </section>

        {/* ── Testimonials ── */}
        <section className="px-5 py-16 sm:px-6 sm:py-20 md:px-10">
          <div className="mx-auto max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-cobalt">Success stories</p>
            <h2 className="mt-3 text-2xl font-bold tracking-tight text-navy sm:text-3xl">Real people. Real results.</h2>
            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              {[
                {
                  name: "Anushka",
                  role: "Software Engineer",
                  quote: "I'd been sending the same resume everywhere and hearing nothing. We rebuilt it around results instead of duties. For the first time, recruiters started calling me back.",
                  outcome: "3 interviews in week 1",
                },
                {
                  name: "Sri",
                  role: "Data Analyst",
                  quote: "I didn't realise how much my LinkedIn and SEEK profiles mattered until we fixed them. Within a couple of weeks, I started getting messages from recruiters instead of chasing them.",
                  outcome: "Offer within 6 weeks",
                },
              ].map((t) => (
                <div key={t.name} className="rounded-2xl border border-ink/8 bg-paper p-6">
                  <div className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-cobalt/10 px-3 py-1 text-xs font-semibold text-cobalt">
                    ✓ {t.outcome}
                  </div>
                  <p className="text-sm leading-relaxed text-ink/70">&ldquo;{t.quote}&rdquo;</p>
                  <div className="mt-4 flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-cobalt/10 text-xs font-bold text-cobalt">
                      {t.name[0]}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-navy">{t.name}</p>
                      <p className="text-xs text-ink/40">{t.role}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Our promise ── */}
        <section className="bg-navy px-5 py-16 sm:px-6 sm:py-20 md:px-10">
          <div className="mx-auto max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-cobalt">Transparency</p>
            <h2 className="mt-3 text-2xl font-bold tracking-tight text-white sm:text-3xl">What we do, and what we don&rsquo;t.</h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              <div className="rounded-2xl border border-cobalt/20 bg-cobalt/5 p-6">
                <p className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-cobalt">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-cobalt/20 text-cobalt">✓</span>
                  We do
                </p>
                <p className="text-sm leading-relaxed text-white/80">
                  Give you a clear system, honest feedback, real mentors, and support until you&rsquo;re interview-ready and beyond.
                </p>
              </div>
              <div className="rounded-2xl bg-white/5 p-6">
                <p className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-white/40">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white/10 text-white/50">✕</span>
                  We don&rsquo;t
                </p>
                <p className="text-sm leading-relaxed text-white/80">
                  Promise jobs, sell visa outcomes, or give migration advice. Anyone who guarantees you a job in Australia is selling you something else.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ── FAQ ── */}
        <section className="px-5 py-16 sm:px-6 sm:py-20 md:px-10">
          <div className="mx-auto max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-cobalt">FAQ</p>
            <h2 className="mt-3 text-2xl font-bold tracking-tight text-navy sm:text-3xl">Common questions.</h2>
            <div className="mt-8 divide-y divide-ink/8">
              {[
                {
                  q: "Do I need to be in Australia already?",
                  a: "You need valid Australian work rights — student, 485, 482, 189, 190, partner, PR, or citizen all work. If you're still offshore, we're happy to speak but we can only start the program once you've arrived and have work rights activated.",
                },
                {
                  q: "Is the first call really free?",
                  a: "Yes. 30 minutes, no pitch deck, no upsell at the end unless you ask. If we're a fit, we'll walk you through the right program. If not, we'll tell you what to do instead.",
                },
                {
                  q: "What happens after I book?",
                  a: "You'll get a Google Calendar invite, a confirmation email, and a WhatsApp reminder 24 hours before. Join on Google Meet from any device.",
                },
                {
                  q: "Can I reschedule?",
                  a: "Yes — the Google Calendar invite includes a rescheduling link. Just give us at least 4 hours' notice.",
                },
              ].map((item) => (
                <FaqItem key={item.q} question={item.q} answer={item.a} />
              ))}
            </div>
          </div>
        </section>

        {/* ── Bottom CTA ── */}
        <section className="bg-cobalt px-5 py-16 text-center sm:px-6 sm:py-20 md:px-10">
          <div className="mx-auto max-w-xl">
            <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Still on the fence?
            </h2>
            <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-white/70">
              It&rsquo;s free. It&rsquo;s 30 minutes. And we&rsquo;ll tell you honestly if we can help or not.
            </p>
            <a
              href="#book"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 text-sm font-semibold text-cobalt shadow-xl transition-all hover:scale-[1.02] active:scale-100"
            >
              Book your free audit
            </a>
          </div>
        </section>
      </main>

      {/* ── Minimal footer ── */}
      <footer className="border-t border-ink/8 bg-paper px-5 py-10 sm:px-6 md:px-10">
        <div className="mx-auto max-w-5xl">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <Logo variant="navy" className="h-9 w-9" />
              <p className="text-sm text-ink/50">The Hiring Project</p>
            </div>
            <div className="flex flex-wrap gap-4 text-xs text-ink/50">
              <a href={`mailto:${contactEmail}`} className="hover:text-cobalt">{contactEmail}</a>
              <a href={`tel:${contactPhone.replace(/\s/g, "")}`} className="hover:text-cobalt">{contactPhone}</a>
            </div>
          </div>
          <div className="mt-5 flex flex-wrap gap-4 text-xs text-ink/40">
            <Link href="/terms" className="hover:text-cobalt">Terms</Link>
            <Link href="/privacy" className="hover:text-cobalt">Privacy</Link>
            <Link href="/cookie-policy" className="hover:text-cobalt">Cookie Policy</Link>
            <button type="button" onClick={() => window.dispatchEvent(new CustomEvent("openCookiePreferences"))}
              className="hover:text-cobalt">Cookie Preferences</button>
          </div>
        </div>
      </footer>
    </div>
  );
}

// ─── Small helpers ────────────────────────────────────────────────────────────

function inputClass(hasError: boolean) {
  return `w-full rounded-xl border ${hasError ? "border-red-400" : "border-ink/10"} bg-white px-4 py-3.5 text-sm font-medium text-ink placeholder:text-ink/30 focus:border-cobalt focus:outline-none focus:ring-2 focus:ring-cobalt/10 transition-colors`;
}

function FormField({ id, label, error, children }: { id: string; label: string; error?: string; children: React.ReactNode }) {
  return (
    <div id={id}>
      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-ink/50">{label}</label>
      {children}
      {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
    </div>
  );
}

function QuestionBlock({ n, question, error, id, children }: {
  n: string; question: string; error?: string; id: string; children: React.ReactNode;
}) {
  return (
    <div id={id} className="rounded-2xl border border-ink/8 bg-white p-6 shadow-sm">
      <p className="mb-3 text-sm font-semibold text-navy">
        <span className="mr-2 font-mono text-xs text-cobalt/60">{n} of 7</span>
        {question}
      </p>
      {children}
      {error && <p className="mt-2 text-xs text-red-500">{error}</p>}
    </div>
  );
}

function FaqItem({ question, answer }: { question: string; answer: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div>
      <button type="button" onClick={() => setOpen((o) => !o)}
        className="flex w-full items-center justify-between gap-4 py-5 text-left">
        <span className="text-sm font-semibold text-navy">{question}</span>
        <svg viewBox="0 0 12 12" className={`h-4 w-4 shrink-0 text-ink/30 transition-transform ${open ? "rotate-180" : ""}`} fill="none">
          <path d="M2 4l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      {open && <p className="pb-5 text-sm leading-relaxed text-ink/60">{answer}</p>}
    </div>
  );
}
