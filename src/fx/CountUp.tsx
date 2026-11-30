import { useEffect, useState } from "react";
import { prefersReducedMotion } from "./intro";

type Props = { to: number; active: boolean; duration?: number; delay?: number };

/** Counts from 0 to `to` with an ease-out curve once `active` turns true. */
const CountUp = ({ to, active, duration = 1400, delay = 0 }: Props) => {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!active) return;
    if (prefersReducedMotion()) {
      setValue(to);
      return;
    }
    let raf = 0;
    const timer = window.setTimeout(() => {
      const start = performance.now();
      const tick = (now: number) => {
        const t = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - t, 4);
        setValue(Math.round(eased * to));
        if (t < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }, delay);
    return () => {
      clearTimeout(timer);
      cancelAnimationFrame(raf);
    };
  }, [active, to, duration, delay]);

  return <>{value}</>;
};

export default CountUp;
