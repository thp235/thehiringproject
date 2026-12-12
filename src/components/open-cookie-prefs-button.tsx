"use client";

export function OpenCookiePrefsButton() {
  return (
    <button
      type="button"
      onClick={() =>
        window.dispatchEvent(new CustomEvent("openCookiePreferences"))
      }
      className="inline-flex items-center rounded-full border border-cobalt bg-card px-5 py-2.5 text-sm font-semibold text-cobalt transition-colors hover:bg-cobalt hover:text-white"
    >
      Manage cookie preferences
    </button>
  );
}
