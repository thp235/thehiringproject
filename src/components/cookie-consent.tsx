"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

// ─── Types ────────────────────────────────────────────────────────────────────

interface ConsentPrefs {
  essential: true;
  analytics: boolean;
  marketing: boolean;
  embeds: boolean;
  timestamp: string;
  version: string;
}

type Phase = "banner" | "modal" | "hidden";

const CONSENT_VERSION = "1.0";
const COOKIE_KEY = "thp_cookie_consent";
const COOKIE_DAYS = 180;

// ─── Cookie helpers ───────────────────────────────────────────────────────────

function readConsentCookie(): ConsentPrefs | null {
  if (typeof document === "undefined") return null;
  const match = document.cookie.match(
    new RegExp(`(?:^|; )${COOKIE_KEY}=([^;]+)`)
  );
  if (!match) return null;
  try {
    return JSON.parse(decodeURIComponent(match[1]));
  } catch {
    return null;
  }
}

function writeConsentCookie(prefs: ConsentPrefs) {
  const expires = new Date();
  expires.setDate(expires.getDate() + COOKIE_DAYS);
  document.cookie = `${COOKIE_KEY}=${encodeURIComponent(
    JSON.stringify(prefs)
  )}; expires=${expires.toUTCString()}; path=/; SameSite=Lax`;
}

// ─── Google Consent Mode v2 ───────────────────────────────────────────────────

function pushConsentUpdate(prefs: Omit<ConsentPrefs, "essential" | "timestamp" | "version">) {
  if (typeof window === "undefined") return;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const w = window as any;
  w.dataLayer = w.dataLayer || [];
  // eslint-disable-next-line prefer-rest-params
  function gtag(...args: unknown[]) { w.dataLayer.push(args); }
  gtag("consent", "update", {
    analytics_storage: prefs.analytics ? "granted" : "denied",
    ad_storage: prefs.marketing ? "granted" : "denied",
    ad_user_data: prefs.marketing ? "granted" : "denied",
    ad_personalization: prefs.marketing ? "granted" : "denied",
  });
  window.dispatchEvent(
    new CustomEvent("cookieConsentUpdated", { detail: prefs })
  );
}

// ─── Default prefs ────────────────────────────────────────────────────────────

function defaultPrefs(): ConsentPrefs {
  const honourDnt =
    typeof navigator !== "undefined" &&
    // @ts-expect-error – GPC is not in every TS lib yet
    (navigator.globalPrivacyControl === true ||
      navigator.doNotTrack === "1");
  return {
    essential: true,
    analytics: !honourDnt,
    marketing: false,
    embeds: true,
    timestamp: new Date().toISOString(),
    version: CONSENT_VERSION,
  };
}

// ─── Toggle component ─────────────────────────────────────────────────────────

function Toggle({
  id,
  checked,
  disabled,
  onChange,
}: {
  id: string;
  checked: boolean;
  disabled?: boolean;
  onChange?: (v: boolean) => void;
}) {
  return (
    <button
      type="button"
      role="switch"
      id={id}
      aria-checked={checked}
      disabled={disabled}
      onClick={() => !disabled && onChange?.(!checked)}
      className={[
        "relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cobalt",
        checked ? "bg-cobalt" : "bg-ink/20",
        disabled ? "cursor-not-allowed opacity-50" : "",
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <span
        aria-hidden="true"
        className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
          checked ? "translate-x-5" : "translate-x-0"
        }`}
      />
    </button>
  );
}

// ─── Main component ───────────────────────────────────────────────────────────

export function CookieConsent() {
  const [phase, setPhase] = useState<Phase>("hidden");
  const [prefs, setPrefs] = useState<ConsentPrefs>(defaultPrefs);
  const modalRef = useRef<HTMLDivElement>(null);

  // On mount: check saved consent
  useEffect(() => {
    const saved = readConsentCookie();
    if (saved && saved.version === CONSENT_VERSION) {
      pushConsentUpdate(saved);
      setPrefs(saved);
      setPhase("hidden");
    } else {
      const d = defaultPrefs();
      setPrefs(d);
      setPhase("banner");
    }
  }, []);

  // Listen for "open preferences" trigger from footer button / cookie policy page
  useEffect(() => {
    function handleOpen() {
      setPhase("modal");
    }
    window.addEventListener("openCookiePreferences", handleOpen);
    return () => window.removeEventListener("openCookiePreferences", handleOpen);
  }, []);

  // Focus trap for the modal
  useEffect(() => {
    if (phase !== "modal" || !modalRef.current) return;
    const el = modalRef.current;
    const focusable = el.querySelectorAll<HTMLElement>(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    first?.focus();

    function trap(e: KeyboardEvent) {
      if (e.key !== "Tab") return;
      if (e.shiftKey) {
        if (document.activeElement === first) {
          e.preventDefault();
          last?.focus();
        }
      } else {
        if (document.activeElement === last) {
          e.preventDefault();
          first?.focus();
        }
      }
    }
    function onEsc(e: KeyboardEvent) {
      if (e.key === "Escape") setPhase("banner");
    }
    el.addEventListener("keydown", trap);
    el.addEventListener("keydown", onEsc);
    return () => {
      el.removeEventListener("keydown", trap);
      el.removeEventListener("keydown", onEsc);
    };
  }, [phase]);

  function acceptAll() {
    const full: ConsentPrefs = {
      essential: true,
      analytics: true,
      marketing: true,
      embeds: true,
      timestamp: new Date().toISOString(),
      version: CONSENT_VERSION,
    };
    writeConsentCookie(full);
    pushConsentUpdate(full);
    setPhase("hidden");
  }

  function rejectNonEssential() {
    const minimal: ConsentPrefs = {
      essential: true,
      analytics: false,
      marketing: false,
      embeds: false,
      timestamp: new Date().toISOString(),
      version: CONSENT_VERSION,
    };
    writeConsentCookie(minimal);
    pushConsentUpdate(minimal);
    setPhase("hidden");
  }

  function savePreferences() {
    const final: ConsentPrefs = {
      ...prefs,
      timestamp: new Date().toISOString(),
      version: CONSENT_VERSION,
    };
    writeConsentCookie(final);
    pushConsentUpdate(final);
    setPhase("hidden");
  }

  if (phase === "hidden") return null;

  return (
    <>
      {/* ── Banner ── */}
      {phase === "banner" && (
        <div
          role="region"
          aria-label="Cookie consent"
          className="fixed bottom-0 left-0 right-0 z-[9999] border-t-4 border-cobalt bg-card shadow-[0_-4px_32px_rgba(0,0,0,0.12)]"
        >
          <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6 md:px-10">
            <div className="flex-1">
              <p className="text-sm font-semibold text-navy">
                We use cookies
              </p>
              <p className="mt-1 max-w-xl text-sm text-ink/60">
                We use cookies to improve your experience, serve personalised
                content, and analyse our traffic. You can choose what we set.{" "}
                <Link
                  href="/cookie-policy"
                  className="text-cobalt underline underline-offset-2 hover:text-cobalt/80"
                >
                  Learn more
                </Link>
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-2.5">
              <button
                type="button"
                onClick={rejectNonEssential}
                className="rounded-full border border-ink/20 bg-transparent px-4 py-2 text-sm font-medium text-ink/70 transition-colors hover:border-ink/40 hover:text-ink"
              >
                Reject non-essential
              </button>
              <button
                type="button"
                onClick={() => setPhase("modal")}
                className="rounded-full border border-cobalt bg-transparent px-4 py-2 text-sm font-medium text-cobalt transition-colors hover:bg-cobalt/5"
              >
                Manage preferences
              </button>
              <button
                type="button"
                onClick={acceptAll}
                className="rounded-full bg-cobalt px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-cobalt/90"
              >
                Accept all
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── Modal ── */}
      {phase === "modal" && (
        <div
          className="fixed inset-0 z-[9999] flex items-end justify-center sm:items-center"
          aria-modal="true"
          role="dialog"
          aria-labelledby="cookie-modal-title"
        >
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-navy/40 backdrop-blur-sm"
            aria-hidden="true"
            onClick={() => setPhase("banner")}
          />

          {/* Panel */}
          <div
            ref={modalRef}
            className="relative z-10 w-full max-w-lg rounded-t-2xl bg-card p-6 shadow-2xl sm:rounded-2xl sm:mx-4"
          >
            <div className="mb-5 flex items-start justify-between gap-4">
              <div>
                <h2
                  id="cookie-modal-title"
                  className="text-lg font-semibold text-navy"
                >
                  Cookie Preferences
                </h2>
                <p className="mt-1 text-sm text-ink/60">
                  Choose which cookies you allow. Essential cookies cannot
                  be disabled.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setPhase("banner")}
                aria-label="Close preferences"
                className="shrink-0 rounded-full p-1.5 text-ink/40 transition-colors hover:bg-ink/5 hover:text-ink"
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path
                    fillRule="evenodd"
                    d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                    clipRule="evenodd"
                  />
                </svg>
              </button>
            </div>

            <div className="space-y-4 divide-y divide-ink/8">
              {/* Essential */}
              <PreferenceRow
                label="Essential"
                description="Required for the website to work. Includes our consent store and payment security cookies. Cannot be disabled."
                id="pref-essential"
                checked={true}
                disabled={true}
              />

              {/* Analytics */}
              <PreferenceRow
                label="Analytics"
                description="Helps us understand how visitors use our site via Google Analytics 4. Data is aggregated and anonymised where possible."
                id="pref-analytics"
                checked={prefs.analytics}
                onChange={(v) => setPrefs((p) => ({ ...p, analytics: v }))}
              />

              {/* Marketing */}
              <PreferenceRow
                label="Marketing"
                description="Enables the Meta Pixel and Google Ads conversion tracking for advertising and campaign measurement."
                id="pref-marketing"
                checked={prefs.marketing}
                onChange={(v) => setPrefs((p) => ({ ...p, marketing: v }))}
              />

              {/* Embeds */}
              <PreferenceRow
                label="Embeds"
                description="Set by third-party tools embedded on our pages, including Calendly (booking) and YouTube (video). Needed for full functionality."
                id="pref-embeds"
                checked={prefs.embeds}
                onChange={(v) => setPrefs((p) => ({ ...p, embeds: v }))}
              />
            </div>

            <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={rejectNonEssential}
                className="rounded-full border border-ink/20 px-4 py-2 text-sm font-medium text-ink/70 transition-colors hover:border-ink/40 hover:text-ink"
              >
                Reject non-essential
              </button>
              <button
                type="button"
                onClick={savePreferences}
                className="rounded-full bg-cobalt px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-cobalt/90"
              >
                Save my preferences
              </button>
            </div>

            <p className="mt-4 text-center text-xs text-ink/40">
              <Link
                href="/cookie-policy"
                className="underline underline-offset-2 hover:text-ink/60"
              >
                Cookie Policy
              </Link>{" "}
              &middot;{" "}
              <Link
                href="/privacy"
                className="underline underline-offset-2 hover:text-ink/60"
              >
                Privacy Policy
              </Link>
            </p>
          </div>
        </div>
      )}
    </>
  );
}

function PreferenceRow({
  label,
  description,
  id,
  checked,
  disabled,
  onChange,
}: {
  label: string;
  description: string;
  id: string;
  checked: boolean;
  disabled?: boolean;
  onChange?: (v: boolean) => void;
}) {
  return (
    <div className="flex items-start justify-between gap-4 pt-4 first:pt-0">
      <div className="flex-1">
        <label
          htmlFor={id}
          className={`text-sm font-medium ${disabled ? "text-ink/50" : "text-navy"}`}
        >
          {label}
          {disabled && (
            <span className="ml-2 rounded-full bg-ink/8 px-2 py-0.5 text-xs font-normal text-ink/50">
              Always on
            </span>
          )}
        </label>
        <p className="mt-0.5 text-xs text-ink/50">{description}</p>
      </div>
      <Toggle
        id={id}
        checked={checked}
        disabled={disabled}
        onChange={onChange}
      />
    </div>
  );
}
