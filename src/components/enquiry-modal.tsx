"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useEnquiry } from "@/lib/enquiry-context";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";
import { challengeOptions, experienceOptions } from "@/data/content";
import { CloseIcon, CheckIcon } from "@/components/ui/icons";

type FormState = {
  fullName: string;
  email: string;
  phone: string;
  currentCountry: string;
  currentRole: string;
  experience: string;
  challenges: string[];
  message: string;
};

const emptyForm: FormState = {
  fullName: "",
  email: "",
  phone: "",
  currentCountry: "",
  currentRole: "",
  experience: "",
  challenges: [],
  message: "",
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
  } else if (!/^\+?[0-9\s-]{7,}$/.test(form.phone)) {
    errors.phone = "Include your country code, e.g. +1 555 123 4567.";
  }
  if (!form.currentCountry.trim()) errors.currentCountry = "Enter your current country.";
  if (!form.currentRole.trim()) errors.currentRole = "Enter your current role or field.";
  if (!form.experience) errors.experience = "Select your years of experience.";
  return errors;
}

export function EnquiryModal() {
  const { isOpen, resource, resourceFile, close } = useEnquiry();
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (!isOpen) return;
    document.body.style.overflow = "hidden";
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") close();
    }
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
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
            className="absolute inset-0 bg-ink/40 backdrop-blur-sm"
            aria-hidden
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="enquiry-modal-title"
            {...panelMotion}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex h-[92dvh] w-full max-w-lg flex-col overflow-y-auto rounded-t-card-lg bg-card p-6 shadow-card-hover sm:h-auto sm:max-h-[90vh] sm:rounded-card-lg sm:p-8"
            style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
          >
            <div className="mx-auto mb-2 h-1.5 w-10 shrink-0 rounded-full bg-ink/15 sm:hidden" />

            <button
              type="button"
              onClick={close}
              aria-label="Close enquiry form"
              className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full text-ink/50 transition-colors hover:bg-paper hover:text-ink sm:right-5 sm:top-5"
            >
              <CloseIcon className="h-4 w-4" />
            </button>

            {/* Mounted fresh every time the modal opens, so form state
                always starts empty without needing to reset it in an effect. */}
            <EnquiryFormBody resource={resource} resourceFile={resourceFile} onClose={close} />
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
  const firstFieldRef = useRef<HTMLInputElement>(null);
  const downloadTriggeredRef = useRef(false);

  const [form, setForm] = useState<FormState>(emptyForm);
  const [errors, setErrors] = useState<Errors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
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
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, resource, resourceFile }),
      });
      if (!response.ok) throw new Error("Request failed");
      setSubmitted(true);
    } catch {
      setSubmitError(
        "Something went wrong sending your enquiry. Please try again, or email us directly."
      );
    } finally {
      setSubmitting(false);
    }
  }

  if (submitted) {
    return (
      <SubmittedPanel
        resource={resource}
        resourceFile={resourceFile}
        downloadTriggeredRef={downloadTriggeredRef}
        onClose={onClose}
      />
    );
  }

  return (
    <>
      <h2 id="enquiry-modal-title" className="text-xl font-bold text-ink sm:text-2xl">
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

      <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4">
        <Field label="Full name" error={errors.fullName}>
          <input
            ref={firstFieldRef}
            type="text"
            value={form.fullName}
            onChange={(e) => updateField("fullName", e.target.value)}
            className={inputClass(Boolean(errors.fullName))}
            autoComplete="name"
          />
        </Field>

        <Field label="Email" error={errors.email}>
          <input
            type="email"
            value={form.email}
            onChange={(e) => updateField("email", e.target.value)}
            className={inputClass(Boolean(errors.email))}
            autoComplete="email"
          />
        </Field>

        <Field label="Phone / WhatsApp (with country code)" error={errors.phone}>
          <input
            type="tel"
            inputMode="tel"
            placeholder="+1 555 123 4567"
            value={form.phone}
            onChange={(e) => updateField("phone", e.target.value)}
            className={inputClass(Boolean(errors.phone))}
            autoComplete="tel"
          />
        </Field>

        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Current country" error={errors.currentCountry}>
            <input
              type="text"
              value={form.currentCountry}
              onChange={(e) => updateField("currentCountry", e.target.value)}
              className={inputClass(Boolean(errors.currentCountry))}
              autoComplete="country-name"
            />
          </Field>
          <Field label="Current role / field" error={errors.currentRole}>
            <input
              type="text"
              value={form.currentRole}
              onChange={(e) => updateField("currentRole", e.target.value)}
              className={inputClass(Boolean(errors.currentRole))}
            />
          </Field>
        </div>

        <Field label="Years of experience" error={errors.experience}>
          <select
            value={form.experience}
            onChange={(e) => updateField("experience", e.target.value)}
            className={inputClass(Boolean(errors.experience))}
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
            className={inputClass(false)}
          />
        </Field>

        {submitError && <p className="text-sm text-red-600">{submitError}</p>}

        <div className="sticky bottom-0 -mx-6 mt-2 bg-card px-6 pb-[max(1rem,env(safe-area-inset-bottom))] pt-3 sm:static sm:mx-0 sm:px-0 sm:pb-0">
          <button
            type="submit"
            disabled={submitting}
            className="w-full rounded-full bg-navy px-7 py-3.5 text-base font-semibold text-white transition-colors hover:bg-navy-ink active:scale-[0.98] disabled:opacity-60 sm:w-auto"
          >
            {submitting ? "Sending…" : "Send enquiry"}
          </button>
        </div>
      </form>
    </>
  );
}

function SubmittedPanel({
  resource,
  resourceFile,
  downloadTriggeredRef,
  onClose,
}: {
  resource?: string;
  resourceFile?: string;
  downloadTriggeredRef: React.RefObject<boolean>;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!resourceFile || downloadTriggeredRef.current) return;
    downloadTriggeredRef.current = true;
    const link = document.createElement("a");
    link.href = resourceFile;
    link.download = "";
    document.body.appendChild(link);
    link.click();
    link.remove();
  }, [resourceFile, downloadTriggeredRef]);

  return (
    <div className="flex flex-1 flex-col items-center justify-center text-center">
      <span className="flex h-14 w-14 items-center justify-center rounded-full bg-cobalt-pale text-navy">
        <CheckIcon className="h-6 w-6" />
      </span>
      <h2 className="mt-5 text-xl font-bold text-ink">Thank you</h2>
      {resourceFile ? (
        <>
          <p className="mt-2 max-w-sm text-sm text-ink/60">
            Your download should start automatically. We&apos;ll also follow
            up by email within 24–48 hours.
          </p>
          <a
            href={resourceFile}
            download
            className="mt-6 rounded-full bg-navy px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-navy-ink"
          >
            Download {resource ?? "your resource"}
          </a>
          <button
            type="button"
            onClick={onClose}
            className="mt-3 text-sm font-semibold text-ink/50 hover:text-ink"
          >
            Close
          </button>
        </>
      ) : (
        <>
          <p className="mt-2 max-w-sm text-sm text-ink/60">
            We&apos;ve got your enquiry. We&apos;ll get back to you within
            24–48 hours with next steps.
          </p>
          <button
            type="button"
            onClick={onClose}
            className="mt-6 rounded-full bg-navy px-6 py-3 text-sm font-semibold text-white"
          >
            Close
          </button>
        </>
      )}
    </div>
  );
}

function inputClass(hasError: boolean) {
  // text-base (16px) prevents iOS Safari auto-zooming into the field on focus.
  return `w-full rounded-xl border bg-paper px-3.5 py-3 text-base text-ink outline-none transition-colors focus:border-cobalt ${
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
      <span className="mb-1.5 block text-sm font-medium text-ink/80">{label}</span>
      {children}
      {error && <span className="mt-1 block text-xs text-red-600">{error}</span>}
    </label>
  );
}
