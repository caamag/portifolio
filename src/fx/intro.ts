import { useSyncExternalStore } from "react";

/**
 * Tiny global store that flips to `true` once the intro preloader finishes.
 * Above-the-fold animations (header, hero) wait for it so they play *after*
 * the curtain opens instead of behind it.
 */
let ready = false;
const listeners = new Set<() => void>();

export const markIntroDone = () => {
  if (ready) return;
  ready = true;
  document.documentElement.classList.add("is-ready");
  listeners.forEach((l) => l());
};

const subscribe = (cb: () => void) => {
  listeners.add(cb);
  return () => listeners.delete(cb);
};

export const useIntroDone = () =>
  useSyncExternalStore(
    subscribe,
    () => ready,
    () => false
  );

/**
 * The site's animations are its showcase, so by default they play even when the
 * OS asks for reduced motion (Windows turns that on when "Animation effects" is
 * off). Flip this to `true` to honour the setting again: every JS effect checks
 * `prefersReducedMotion()` and skips itself.
 */
const RESPECT_REDUCED_MOTION = false;

export const prefersReducedMotion = () =>
  RESPECT_REDUCED_MOTION &&
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export const hasFinePointer = () =>
  typeof window !== "undefined" && window.matchMedia("(pointer: fine)").matches;
