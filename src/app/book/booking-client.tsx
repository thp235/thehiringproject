"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Logo } from "@/components/ui/logo";
import { placementLogos, calendlyUrl, contactEmail, contactPhone } from "@/data/content";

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

// ─── UTM reader ───────────────────────────────────────────────────────────────

function readUtms() {
  if (typeof window === "undefined") return {};
  const p = new URLSearchParams(window.location.search);
  const keys = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"];
  return Object.fromEntries(keys.flatMap((k) => (p.get(k) ? [[k, p.get(k)!]] : [])));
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

// ─── Main component ───────────────────────────────────────────────────────────

export function BookingClient() {
  const [form, setFormState] = useState<FormData>(EMPTY_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({});
  const [submitted, setSubmitted] = useState(false);
  const [calendlyReady, setCalendlyReady] = useState(false);
  const formStartedRef = useRef(false);

  // Restore from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) setFormState(JSON.parse(saved));
    } catch { /* ignore */ }
  }, []);

  // Autosave to localStorage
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

  // Progress: how many of the 13 required fields are filled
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
    setTimeout(() => setCalendlyReady(true), 100);
  }

  // Build Calendly URL with prefill + UTMs
  function buildCalendlyUrl() {
    const utms = readUtms();
    const base = calendlyUrl;
    const p = new URLSearchParams({
      name: form.name,
      email: form.email,
      a1: form.q1,
      a2: form.q2,
      a3: form.q3 === "Other" ? form.q3Other : form.q3,
      a4: form.q4,
      a5: form.q5,
      a6: form.q6,
      a7: form.q7,
      hide_gdpr_banner: "1",
      primary_color: "5b5bff",
      ...utms,
    });
    return `${base}?${p.toString()}`;
  }

  // Listen for Calendly booking_completed event
  useEffect(() => {
    if (!submitted) return;
    function handleMessage(e: MessageEvent) {
      if (e.data?.event === "calendly.event_scheduled") {
        pushEvent("booking_completed", { form_name: "booking_page" });
      }
    }
    window.addEventListener("message", handleMessage);
    return () => window.removeEventListener("message", handleMessage);
  }, [submitted]);

  return (
    <div className="min-h-screen bg-white">
      {/* ── Minimal header ── */}
      <header className="sticky top-0 z-50 border-b border-ink/5 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-5xl items-center px-5 sm:px-6 md:px-10">
          {/* Logo — intentionally not linked (prevents drop-off) */}
          <span aria-label="The Hiring Project">
            <Logo variant="navy" className="h-11 w-11" />
          </span>
        </div>
      </header>

      <main>
        {/* ── Hero ── */}
        <section className="bg-navy px-5 py-20 text-center sm:px-6 sm:py-24 md:px-10">
          <div className="mx-auto max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-cobalt-pale/70">
              Free 30-minute call
            </p>
            <h1 className="mt-4 text-4xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-6xl">
              Book your free 30-minute career audit.
            </h1>
            <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-white/70">
              In 30 minutes we&rsquo;ll show you exactly why Australian recruiters aren&rsquo;t calling back — and whether our system is the right fit to change that.
            </p>
            <p className="mt-4 text-sm text-white/40">
              No pitch. No pressure. If we&rsquo;re not the right help, we&rsquo;ll tell you.
            </p>
            <a href="#book" className="mt-8 inline-flex items-center gap-2 rounded-full bg-cobalt px-8 py-4 text-sm font-semibold text-white transition-colors hover:bg-cobalt/90">
              Grab a time
              <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
                <path d="M8 3v10M4 9l4 4 4-4" />
              </svg>
            </a>
          </div>
        </section>

        {/* ── Trust strip ── */}
        <section className="border-b border-ink/5 bg-paper px-5 py-8 sm:px-6 md:px-10">
          <div className="mx-auto max-w-5xl text-center">
            <p className="text-xs font-semibold uppercase tracking-widest text-ink/40">
              200+ internationals we&rsquo;ve worked with now hold roles at
            </p>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-6 opacity-50 grayscale">
              {placementLogos.slice(0, 8).map((logo) => (
                <Image key={logo.id} src={logo.image} alt={logo.name} width={80} height={28} className="h-7 w-auto object-contain" />
              ))}
            </div>
          </div>
        </section>

        {/* ── What to expect ── */}
        <section className="px-5 py-16 sm:px-6 sm:py-20 md:px-10">
          <div className="mx-auto max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-cobalt">What happens on the call</p>
            <h2 className="mt-3 text-2xl font-bold tracking-tight text-navy sm:text-3xl">
              30 minutes. No fluff. Real answers.
            </h2>
            <div className="mt-8 flex flex-col gap-5">
              {[
                {
                  n: "01",
                  title: "We review your current profile live",
                  body: "Resume, LinkedIn, how you're applying — we look at it all in real time.",
                },
                {
                  n: "02",
                  title: "We name the 1–3 specific things costing you callbacks",
                  body: "Not generic advice. The actual blockers in your situation.",
                },
                {
                  n: "03",
                  title: "You get an honest answer",
                  body: "Whether we can help, or whether you'd be better served elsewhere.",
                },
              ].map((item) => (
                <div key={item.n} className="flex gap-4 rounded-2xl border border-ink/8 bg-paper p-5">
                  <span className="font-mono text-xs text-cobalt/60">{item.n}</span>
                  <div>
                    <p className="font-semibold text-navy">{item.title}</p>
                    <p className="mt-1 text-sm text-ink/60">{item.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Qualifying form ── */}
        <section id="book" className="scroll-mt-20 bg-paper px-5 py-16 sm:px-6 sm:py-20 md:px-10">
          <div className="mx-auto max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-cobalt">Step 1 of 2</p>
            <h2 className="mt-3 text-2xl font-bold tracking-tight text-navy sm:text-3xl">
              Grab a time that works for you.
            </h2>
            <p className="mt-2 text-sm text-ink/60">
              Answer 7 quick questions so your coach walks into the call already knowing your situation. Takes 60 seconds.
            </p>

            <AnimatePresence mode="wait">
              {!submitted ? (
                <motion.div key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  {/* Progress bar */}
                  <div className="mt-6">
                    <div className="mb-1.5 flex items-center justify-between text-xs text-ink/40">
                      <span>{filled} of {REQUIRED_KEYS.length} fields complete</span>
                      <span>{progress}%</span>
                    </div>
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-ink/8">
                      <motion.div className="h-full rounded-full bg-cobalt" animate={{ width: `${progress}%` }} transition={{ duration: 0.3 }} />
                    </div>
                  </div>

                  <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-7">
                    {/* Contact fields */}
                    <fieldset>
                      <legend className="text-sm font-semibold uppercase tracking-widest text-ink/40">Your details</legend>
                      <div className="mt-4 grid gap-4 sm:grid-cols-2">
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
                        <FormField id="field-city" label="City in Australia (or current city)" error={errors.city}>
                          <input id="field-city" type="text" placeholder="e.g. Melbourne, Sydney" value={form.city}
                            onChange={(e) => field("city")(e.target.value)} autoComplete="address-level2"
                            className={inputClass(!!errors.city)} />
                        </FormField>
                      </div>
                    </fieldset>

                    {/* Q1 */}
                    <fieldset>
                      <legend id="field-q1" className="text-sm font-semibold text-navy">
                        1 of 7 &nbsp;·&nbsp; Are you currently in Australia?
                      </legend>
                      <div className="mt-3">
                        <RadioGroup name="q1" value={form.q1} onChange={field("q1")} options={["Yes, I'm in Australia", "Not yet, I'm planning to move", "I was in Australia but currently offshore"]} />
                        {errors.q1 && <p className="mt-1 text-xs text-red-500">{errors.q1}</p>}
                        {form.q1 === "Not yet, I'm planning to move" && (
                          <div className="mt-3 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs text-amber-800">
                            Our program works best once you&rsquo;re in Australia with activated work rights. You&rsquo;re welcome to book, but we&rsquo;ll be upfront about what we can and can&rsquo;t help with before you arrive.
                          </div>
                        )}
                      </div>
                    </fieldset>

                    {/* Q2 */}
                    <fieldset>
                      <legend id="field-q2" className="text-sm font-semibold text-navy">
                        2 of 7 &nbsp;·&nbsp; Which visa do you hold (or plan to hold)?
                      </legend>
                      <div className="mt-3">
                        <RadioGroup name="q2" value={form.q2} onChange={field("q2")} options={["485 Graduate (post-study work)", "482 TSS (employer sponsored)", "189 / 190 Skilled Independent / Nominated", "Student visa (500)", "Partner visa (820 / 309)", "PR / Citizen", "Other"]} />
                        {errors.q2 && <p className="mt-1 text-xs text-red-500">{errors.q2}</p>}
                      </div>
                    </fieldset>

                    {/* Q3 */}
                    <fieldset>
                      <legend id="field-q3" className="text-sm font-semibold text-navy">
                        3 of 7 &nbsp;·&nbsp; What&rsquo;s your field or target role?
                      </legend>
                      <div className="mt-3">
                        <select value={form.q3} onChange={(e) => field("q3")(e.target.value)}
                          className={`w-full ${inputClass(!!errors.q3)}`}>
                          <option value="" disabled>Select your field…</option>
                          {["Technology / Software", "Data / Analytics / AI", "Finance / Accounting", "Engineering", "Marketing / Growth", "Business / Operations / Consulting", "Healthcare", "Government / Policy", "Other"].map((o) => (
                            <option key={o} value={o}>{o}</option>
                          ))}
                        </select>
                        {errors.q3 && <p className="mt-1 text-xs text-red-500">{errors.q3}</p>}
                        {form.q3 === "Other" && (
                          <input type="text" placeholder="Describe your field or target role" value={form.q3Other}
                            onChange={(e) => field("q3Other")(e.target.value)}
                            className={`mt-2 w-full ${inputClass(!!errors.q3Other)}`} />
                        )}
                        {errors.q3Other && <p className="mt-1 text-xs text-red-500">{errors.q3Other}</p>}
                      </div>
                    </fieldset>

                    {/* Q4 */}
                    <fieldset>
                      <legend id="field-q4" className="text-sm font-semibold text-navy">
                        4 of 7 &nbsp;·&nbsp; How many years of professional experience do you have?
                      </legend>
                      <div className="mt-3">
                        <RadioGroup name="q4" value={form.q4} onChange={field("q4")} options={["0–1 year", "1–3 years", "3–5 years", "5–8 years", "8+ years"]} />
                        {errors.q4 && <p className="mt-1 text-xs text-red-500">{errors.q4}</p>}
                      </div>
                    </fieldset>

                    {/* Q5 */}
                    <fieldset>
                      <legend id="field-q5" className="text-sm font-semibold text-navy">
                        5 of 7 &nbsp;·&nbsp; What happens when you apply right now?
                      </legend>
                      <div className="mt-3">
                        <RadioGroup name="q5" value={form.q5} onChange={field("q5")} options={["No replies at all", "A few screening calls, but nothing progresses", "Interviews but never the offer", "I've only sent a handful of applications so far"]} />
                        {errors.q5 && <p className="mt-1 text-xs text-red-500">{errors.q5}</p>}
                      </div>
                    </fieldset>

                    {/* Q6 */}
                    <fieldset>
                      <legend id="field-q6" className="text-sm font-semibold text-navy">
                        6 of 7 &nbsp;·&nbsp; How soon do you want to start fixing this?
                      </legend>
                      <div className="mt-3">
                        <RadioGroup name="q6" value={form.q6} onChange={field("q6")} options={["Right now — this week", "Within the next month", "Within the next 3 months", "Just exploring for now"]} />
                        {errors.q6 && <p className="mt-1 text-xs text-red-500">{errors.q6}</p>}
                      </div>
                    </fieldset>

                    {/* Q7 */}
                    <fieldset>
                      <legend id="field-q7" className="text-sm font-semibold text-navy">
                        7 of 7 &nbsp;·&nbsp; If the fit is right, could you invest in paid support?
                      </legend>
                      <div className="mt-3">
                        <RadioGroup name="q7" value={form.q7} onChange={field("q7")} options={["Yes, in full", "Yes, with a payment plan", "Not right now", "Depends on what's offered"]} />
                        {errors.q7 && <p className="mt-1 text-xs text-red-500">{errors.q7}</p>}
                      </div>
                    </fieldset>

                    <button type="submit"
                      className="w-full rounded-full bg-cobalt py-4 text-sm font-semibold text-white transition-colors hover:bg-cobalt/90">
                      Continue to pick a time →
                    </button>
                    <p className="text-center text-xs text-ink/30">Your answers are saved automatically. No spam — ever.</p>
                  </form>
                </motion.div>
              ) : (
                <motion.div key="calendly" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="mt-8">
                  <div className="mb-5 rounded-2xl border border-cobalt/20 bg-cobalt/5 px-5 py-4 text-sm text-cobalt">
                    ✓ Details saved. Pick a time below and you&rsquo;re booked.
                  </div>
                  {calendlyReady && (
                    <>
                      <div className="calendly-inline-widget overflow-hidden rounded-2xl border border-ink/8 shadow-sm"
                        data-url={buildCalendlyUrl()} style={{ minWidth: 320, height: 700 }} />
                      <script type="text/javascript" src="https://assets.calendly.com/assets/external/widget.js" async />
                    </>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </section>

        {/* ── Testimonials ── */}
        <section className="px-5 py-16 sm:px-6 sm:py-20 md:px-10">
          <div className="mx-auto max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-cobalt">What they say</p>
            <h2 className="mt-3 text-2xl font-bold tracking-tight text-navy sm:text-3xl">Real people. Real results.</h2>
            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              {[
                {
                  name: "Anushka",
                  category: "Resume",
                  quote: "I'd been sending the same resume everywhere and hearing nothing. We rebuilt it around results instead of duties. For the first time, recruiters started calling me back.",
                },
                {
                  name: "Sri",
                  category: "LinkedIn & SEEK",
                  quote: "I didn't realise how much my LinkedIn and SEEK profiles mattered until we fixed them. Within a couple of weeks, I started getting messages from recruiters instead of chasing them.",
                },
              ].map((t) => (
                <div key={t.name} className="rounded-2xl border border-ink/8 bg-paper p-6">
                  <p className="text-sm leading-relaxed text-ink/70">&ldquo;{t.quote}&rdquo;</p>
                  <div className="mt-4">
                    <p className="text-sm font-semibold text-navy">{t.name}</p>
                    <p className="text-xs text-ink/40">{t.category}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Our promise ── */}
        <section className="bg-navy px-5 py-16 sm:px-6 sm:py-20 md:px-10">
          <div className="mx-auto max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-cobalt-pale/70">Transparency</p>
            <h2 className="mt-3 text-2xl font-bold tracking-tight text-white sm:text-3xl">What we do, and what we don&rsquo;t.</h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              <div className="rounded-2xl bg-white/5 p-6">
                <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-cobalt-pale/60">We do</p>
                <p className="text-sm leading-relaxed text-white/80">
                  Give you a clear system, honest feedback, real mentors, and support until you&rsquo;re interview-ready and beyond.
                </p>
              </div>
              <div className="rounded-2xl bg-white/5 p-6">
                <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-cobalt-pale/60">We don&rsquo;t</p>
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
              ].map((item) => (
                <FaqItem key={item.q} question={item.q} answer={item.a} />
              ))}
            </div>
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
