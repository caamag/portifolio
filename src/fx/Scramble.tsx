import { useEffect, useState } from "react";
import { useInView } from "./useInView";
import { prefersReducedMotion } from "./intro";

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%&*<>/\\{}[]=+-_";

type Props = { text: string; active?: boolean; duration?: number };

/** "Decoding" text effect: random glyphs resolve into the real text, left to right. */
const Scramble = ({ text, active, duration = 900 }: Props) => {
  const [ref, inView] = useInView<HTMLSpanElement>({ threshold: 0.5 });
  const on = active ?? inView;
  const [out, setOut] = useState(text);

  useEffect(() => {
    if (!on || prefersReducedMotion()) {
      setOut(text);
      return;
    }
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const resolved = Math.floor(t * text.length);
      let s = "";
      for (let i = 0; i < text.length; i++) {
        const ch = text[i];
        if (i < resolved || ch === " ") s += ch;
        else s += GLYPHS[(Math.random() * GLYPHS.length) | 0];
      }
      setOut(s);
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [on, text, duration]);

  return (
    <span ref={ref} aria-label={text}>
      <span aria-hidden style={{ opacity: on ? 1 : 0, transition: "opacity 200ms" }}>
        {out}
      </span>
    </span>
  );
};

export default Scramble;
