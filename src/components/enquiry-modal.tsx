"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { useEnquiry } from "@/lib/enquiry-context";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";
import { challengeOptions, experienceOptions } from "@/data/content";
import { countryCodes, DEFAULT_COUNTRY_ISO } from "@/data/country-codes";
import { CloseIcon } from "@/components/ui/icons";

type FormState = {
  fullName: string;
  email: string;
  countryIso: string;
  phone: string;
  currentRole: string;
  experience: string;
  challenges: string[];
  message: string;
  whatsappOptIn: boolean;
};

const emptyForm: FormState = {
  fullName: "",
  email: "",
  countryIso: DEFAULT_COUNTRY_ISO,
  phone: "",
  currentRole: "",
  experience: "",
  challenges: [],
  message: "",
  whatsappOptIn: true,
};

type Errors = Partial<Record<keyof FormState, string>>;

function validate(form: FormState): Errors {
  const errors: Errors = {};
  if (!form.fullName.trim()) errors.fullName = "Enter your full name.";
  if (!form.email.trim()) {
    errors.email = "Enter your email.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
    errors.email = "Enter a valid email address.";
  }
  if (!form.phone.trim()) {
    errors.phone = "Enter your phone / WhatsApp number.";
  } else if (!/^[0-9\s-]{5,}$/.test(form.phone)) {
    errors.phone = "Enter a valid phone number.";
  }
  if (!form.currentRole.trim())
    errors.currentRole = "Enter your current role or field.";
  if (!form.experience) errors.experience = "Select your years of experience.";
  return errors;
}

function dialCodeFor(iso: string) {
  return countryCodes.find((c) => c.iso === iso)?.dial ?? "+61";
}

/** window.innerHeight/innerWidth always reflect the real visible viewport —
 * unlike the dvh/svh CSS units, which some mobile/in-app-browser engines
 * don't support (silently dropping the declaration and leaving the modal
 * unbounded, which is what let it clip and let the page scroll behind it).
 *
 * Deliberately NOT using window.visualViewport here: it shrinks the moment
 * the on-screen keyboard opens, which was making the whole panel resize
 * (feeling like it "slides") every time a field was focused. Keeping the
 * panel height fixed to the layout viewport means a field hidden behind the
 * keyboard is reached by scrolling the fields list instead, which users can
 * do with a normal touch/trackpad scroll. */
function useViewportSize() {
  const [size, setSize] = useState(() => ({
    width: typeof window !== "undefined" ? window.innerWidth : 1280,
    height: typeof window !== "undefined" ? window.innerHeight : 900,
  }));

  useEffect(() => {
    function update() {
      setSize({ width: window.innerWidth, height: window.innerHeight });
    }
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  return size;
}

export function EnquiryModal() {
  const { isOpen, resource, resourceFile, close } = useEnquiry();
  const reduced = usePrefersReducedMotion();
  const { width, height } = useViewportSize();
  const isDesktop = width >= 640;
  const panelHeight = isDesktop
    ? Math.min(672, Math.round(height * 0.85))
    : Math.round(height * 0.92);

  useEffect(() => {
    if (!isOpen) return;
    // iOS Safari ignores `overflow: hidden` on body while a touch scroll is
    // already in progress — pinning it with `position: fixed` is the only
    // reliable cross-browser way to stop the page scrolling behind the modal.
    const scrollY = window.scrollY;
    const { style } = document.body;
    style.position = "fixed";
    style.top = `-${scrollY}px`;
    style.left = "0";
    style.right = "0";
    style.overflow = "hidden";

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") close();
    }
    window.addEventListener("keydown", onKeyDown);
    return () => {
      style.position = "";
      style.top = "";
      style.left = "";
      style.right = "";
      style.overflow = "";
      window.scrollTo(0, scrollY);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, close]);

  const panelMotion = reduced
    ? { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 } }
    : {
        initial: { opacity: 0, y: 32 },
        animate: { opacity: 1, y: 0 },
        exit: { opacity: 0, y: 32 },
      };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-end justify-center sm:items-center sm:p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={close}
            onTouchMove={(e) => e.preventDefault()}
            className="absolute inset-0 touch-none overscroll-contain bg-ink/40 backdrop-blur-sm"
            aria-hidden
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="enquiry-modal-title"
            {...panelMotion}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            style={{ height: panelHeight }}
            className="relative flex w-full max-w-lg flex-col overflow-hidden overscroll-contain rounded-t-card-lg bg-card shadow-card-hover sm:rounded-card-lg"
          >
            <div className="mx-auto mb-1 mt-2.5 h-1.5 w-10 shrink-0 rounded-full bg-ink/15 sm:hidden" />

            <button
              type="button"
              onClick={close}
              aria-label="Close enquiry form"
              className="absolute right-3 top-3 z-10 flex h-11 w-11 items-center justify-center rounded-full text-ink/50 transition-colors hover:bg-paper hover:text-ink sm:right-4 sm:top-4"
            >
              <CloseIcon className="h-4 w-4" />
            </button>

            {/* Mounted fresh every time the modal opens, so form state
                always starts empty without needing to reset it in an effect. */}
            <EnquiryFormBody
              resource={resource}
              resourceFile={resourceFile}
              onClose={close}
            />
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

function EnquiryFormBody({
  resource,
  resourceFile,
  onClose,
}: {
  resource?: string;
  resourceFile?: string;
  onClose: () => void;
}) {
  const router = useRouter();
  const firstFieldRef = useRef<HTMLInputElement>(null);

  const [form, setForm] = useState<FormState>(emptyForm);
  const [errors, setErrors] = useState<Errors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  useEffect(() => {
    const timeout = setTimeout(() => firstFieldRef.current?.focus(), 50);
    return () => clearTimeout(timeout);
  }, []);

  function updateField<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
  }

  function toggleChallenge(option: string) {
    setForm((prev) => ({
      ...prev,
      challenges: prev.challenges.includes(option)
        ? prev.challenges.filter((item) => item !== option)
        : [...prev.challenges, option],
    }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validate(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    setSubmitError(null);
    try {
      const dial = dialCodeFor(form.countryIso);
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          phone: `${dial} ${form.phone.trim()}`,
          resource,
          resourceFile,
        }),
      });
      if (!response.ok) throw new Error("Request failed");

      const params = new URLSearchParams();
      if (resource) params.set("resource", resource);
      if (resourceFile) params.set("file", resourceFile);
      onClose();
      router.push(`/thank-you${params.size ? `?${params.toString()}` : ""}`);
      // Stays "submitting" intentionally — the page is navigating away, so
      // there's no form left to re-enable.
    } catch {
      setSubmitError(
        "Something went wrong sending your enquiry. Please try again, or email us directly.",
      );
      setSubmitting(false);
    }
  }

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="shrink-0 px-6 pt-4 sm:px-8 sm:pt-8">
        <h2
          id="enquiry-modal-title"
          className="text-xl font-bold text-ink sm:text-2xl"
        >
          {resourceFile ? "Get your free download" : "Enquire now"}
        </h2>
        <p className="mt-1.5 text-sm text-ink/60">
          {resourceFile
            ? "A few quick details and we'll send you straight to the download."
            : "Tell us where you are and we'll get back to you within 24–48 hours."}
        </p>
        {resource && (
          <p className="mt-2 inline-flex w-fit items-center rounded-full bg-cobalt-pale px-3 py-1 text-xs font-semibold text-navy">
            Regarding: {resource}
          </p>
        )}
      </div>

      <form onSubmit={handleSubmit} className="flex min-h-0 flex-1 flex-col">
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-6 py-5 sm:px-8">
          <div className="flex flex-col gap-4">
            <Field label="Full name" error={errors.fullName}>
              <input
                ref={firstFieldRef}
                type="text"
                value={form.fullName}
                onChange={(e) => updateField("fullName", e.target.value)}
                className={`${inputClass(Boolean(errors.fullName))} w-full`}
                autoComplete="name"
              />
            </Field>

            <Field label="Email" error={errors.email}>
              <input
                type="email"
                value={form.email}
                onChange={(e) => updateField("email", e.target.value)}
                className={`${inputClass(Boolean(errors.email))} w-full`}
                autoComplete="email"
              />
            </Field>

            <Field label="Phone / WhatsApp" error={errors.phone}>
              <div className="flex gap-2">
                <select
                  value={form.countryIso}
                  onChange={(e) => updateField("countryIso", e.target.value)}
                  aria-label="Country code"
                  className={`${inputClass(false)} w-[7.5rem] shrink-0 px-2 text-sm`}
                >
                  {countryCodes.map((c) => (
                    <option key={c.iso} value={c.iso}>
                      {c.iso} {c.dial}
                    </option>
                  ))}
                </select>
                <input
                  type="tel"
                  inputMode="tel"
                  placeholder="412 345 678"
                  value={form.phone}
                  onChange={(e) => updateField("phone", e.target.value)}
                  className={`${inputClass(Boolean(errors.phone))} min-w-0 flex-1`}
                  autoComplete="tel-national"
                />
              </div>
            </Field>

            <label className="flex items-start gap-3 rounded-xl border border-ink/15 bg-paper p-3.5">
              <input
                type="checkbox"
                checked={form.whatsappOptIn}
                onChange={(e) => updateField("whatsappOptIn", e.target.checked)}
                className="mt-0.5 h-4 w-4 shrink-0 accent-cobalt"
              />
              <span className="text-sm text-ink/70">
                Yes, send me free resources, tips and updates on WhatsApp.
              </span>
            </label>

            <Field label="Current role / field" error={errors.currentRole}>
              <input
                type="text"
                value={form.currentRole}
                onChange={(e) => updateField("currentRole", e.target.value)}
                className={`${inputClass(Boolean(errors.currentRole))} w-full`}
              />
            </Field>

            <Field label="Years of experience" error={errors.experience}>
              <select
                value={form.experience}
                onChange={(e) => updateField("experience", e.target.value)}
                className={`${inputClass(Boolean(errors.experience))} w-full`}
              >
                <option value="">Select…</option>
                {experienceOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </Field>

            <div>
              <p className="mb-2 text-sm font-medium text-ink/80">
                What&apos;s your biggest challenge right now?
              </p>
              <div className="flex flex-wrap gap-2">
                {challengeOptions.map((option) => {
                  const active = form.challenges.includes(option);
                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() => toggleChallenge(option)}
                      aria-pressed={active}
                      className={`flex min-h-11 items-center rounded-full border px-4 py-2.5 text-sm font-semibold transition-colors active:scale-[0.98] ${
                        active
                          ? "border-navy bg-navy text-white"
                          : "border-ink/15 bg-transparent text-ink/60 hover:border-cobalt hover:text-cobalt"
                      }`}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>
            </div>

            <Field label="Message (optional)">
              <textarea
                value={form.message}
                onChange={(e) => updateField("message", e.target.value)}
                rows={3}
                className={`${inputClass(false)} w-full`}
              />
            </Field>

            {submitError && (
              <p className="text-sm text-red-600">{submitError}</p>
            )}
          </div>
        </div>

        <div className="shrink-0 border-t border-ink/10 bg-card px-6 py-4 pb-[max(1rem,env(safe-area-inset-bottom))] sm:px-8">
          <button
            type="submit"
            disabled={submitting}
            className="w-full rounded-full bg-navy px-7 py-3.5 text-base font-semibold text-white transition-colors hover:bg-navy-ink active:scale-[0.98] disabled:opacity-60 sm:w-auto"
          >
            {submitting ? "Sending…" : "Send enquiry"}
          </button>
        </div>
      </form>
    </div>
  );
}

function inputClass(hasError: boolean) {
  // text-base (16px) prevents iOS Safari auto-zooming into the field on focus.
  return `rounded-xl border bg-paper px-3.5 py-3 text-base text-ink outline-none transition-colors focus:border-cobalt ${
    hasError ? "border-red-400" : "border-ink/15"
  }`;
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium text-ink/80">
        {label}
      </span>
      {children}
      {error && (
        <span className="mt-1 block text-xs text-red-600">{error}</span>
      )}
    </label>
  );
}
