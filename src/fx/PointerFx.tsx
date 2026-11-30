import { useEffect } from "react";
import { hasFinePointer, prefersReducedMotion } from "./intro";

/**
 * One delegated pointer listener drives two effects declared in markup:
 *
 *  - `data-tilt[="<deg>"]`  → sets --rx / --ry (3D tilt) and --px / --py
 *                             (cursor position, for spotlight glows).
 *  - `data-magnetic[="<f>"]` → sets --mx / --my so the element leans toward the cursor.
 *
 * The CSS for each element decides how to use those variables.
 */
const PointerFx = () => {
  useEffect(() => {
    if (!hasFinePointer() || prefersReducedMotion()) return;

    let tiltEl: HTMLElement | null = null;
    let magEl: HTMLElement | null = null;

    const resetTilt = (el: HTMLElement) => {
      el.style.setProperty("--rx", "0deg");
      el.style.setProperty("--ry", "0deg");
      el.classList.remove("is-hovered");
    };
    const resetMag = (el: HTMLElement) => {
      el.style.setProperty("--mx", "0px");
      el.style.setProperty("--my", "0px");
    };

    const onMove = (e: PointerEvent) => {
      const target = e.target as Element | null;

      const t = target?.closest<HTMLElement>("[data-tilt]") ?? null;
      if (tiltEl && tiltEl !== t) resetTilt(tiltEl);
      tiltEl = t;
      if (t) {
        const r = t.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width;
        const y = (e.clientY - r.top) / r.height;
        const max = Number(t.dataset.tilt) || 8;
        t.style.setProperty("--rx", `${(0.5 - y) * max}deg`);
        t.style.setProperty("--ry", `${(x - 0.5) * max}deg`);
        t.style.setProperty("--px", `${x * 100}%`);
        t.style.setProperty("--py", `${y * 100}%`);
        t.classList.add("is-hovered");
      }

      const m = target?.closest<HTMLElement>("[data-magnetic]") ?? null;
      if (magEl && magEl !== m) resetMag(magEl);
      magEl = m;
      if (m) {
        const r = m.getBoundingClientRect();
        const f = Number(m.dataset.magnetic) || 0.3;
        m.style.setProperty("--mx", `${(e.clientX - (r.left + r.width / 2)) * f}px`);
        m.style.setProperty("--my", `${(e.clientY - (r.top + r.height / 2)) * f}px`);
      }
    };

    const onLeave = () => {
      if (tiltEl) resetTilt(tiltEl);
      if (magEl) resetMag(magEl);
      tiltEl = magEl = null;
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return null;
};

export default PointerFx;
