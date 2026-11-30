"use client";

import { useSyncExternalStore } from "react";

const query = "(pointer: coarse)";

function subscribe(callback: () => void) {
  const media = window.matchMedia(query);
  media.addEventListener("change", callback);
  return () => media.removeEventListener("change", callback);
}

function getSnapshot() {
  return window.matchMedia(query).matches;
}

function getServerSnapshot() {
  return false;
}

/** True on touch/coarse-pointer devices — used to skip mouse-only effects
 * (tilt, magnetic buttons, Lenis smooth scroll) rather than relying on
 * screen width, since some touch devices are wide and some mice are on
 * narrow windows. */
export function usePointerCoarse() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
