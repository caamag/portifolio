import { useEffect, useState } from "react";
import styled, { keyframes, css } from "styled-components";
import { theme } from "../global/theme";
import { markIntroDone, prefersReducedMotion } from "./intro";
import Logo from "../assets/logo.png";

const DURATION = 1500;

const spin = keyframes`to { transform: rotate(360deg); }`;
const logoIn = keyframes`
  from { opacity: 0; transform: scale(0.6) rotate(-30deg); filter: blur(8px); }
  to   { opacity: 1; transform: none; filter: none; }
`;

const Overlay = styled.div<{ $leaving: boolean }>`
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: grid;
  place-items: center;
  pointer-events: ${(p) => (p.$leaving ? "none" : "auto")};
`;

const Panel = styled.div<{ $leaving: boolean; $side: "top" | "bottom" }>`
  position: absolute;
  left: 0;
  right: 0;
  height: 50.5%;
  background: ${theme.bg};
  ${(p) => (p.$side === "top" ? "top: 0;" : "bottom: 0;")}
  transition: transform 900ms cubic-bezier(0.76, 0, 0.24, 1);
  ${(p) =>
    p.$leaving &&
    css`
      transform: translateY(${p.$side === "top" ? "-101%" : "101%"});
    `}

  &::after {
    content: "";
    position: absolute;
    left: 0;
    right: 0;
    height: 1px;
    ${(p) => (p.$side === "top" ? "bottom: 0;" : "top: 0;")}
    background: ${theme.gradient};
    opacity: ${(p) => (p.$leaving ? 1 : 0)};
    box-shadow: 0 0 24px ${theme.accent};
    transition: opacity 200ms;
  }
`;

const Center = styled.div<{ $leaving: boolean }>`
  position: relative;
  z-index: 1;
  display: grid;
  justify-items: center;
  gap: 22px;
  transition: opacity 350ms ease, transform 500ms ease;
  ${(p) =>
    p.$leaving &&
    css`
      opacity: 0;
      transform: scale(0.92);
    `}
`;

const Mark = styled.div`
  position: relative;
  width: 84px;
  height: 84px;
  display: grid;
  place-items: center;

  img {
    width: 44px;
    height: 44px;
    animation: ${logoIn} 700ms cubic-bezier(0.16, 1, 0.3, 1) both;
  }

  &::before {
    content: "";
    position: absolute;
    inset: 0;
    border-radius: 50%;
    padding: 2px;
    background: conic-gradient(from 0deg, transparent 0 55%, ${theme.accent}, ${theme.accent2});
    -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
    -webkit-mask-composite: xor;
    mask-composite: exclude;
    animation: ${spin} 900ms linear infinite;
  }
`;

const Count = styled.div`
  font-family: "JetBrains Mono", monospace;
  font-size: 13px;
  letter-spacing: 0.2em;
  color: ${theme.muted};
  font-variant-numeric: tabular-nums;
`;

const Bar = styled.div`
  width: 180px;
  height: 2px;
  border-radius: 2px;
  background: ${theme.border};
  overflow: hidden;

  i {
    display: block;
    height: 100%;
    background: ${theme.gradient};
    box-shadow: 0 0 12px ${theme.accent};
    transform-origin: 0 50%;
  }
`;

/** Short intro: spinning logo + counter, then the screen splits open. */
const Preloader = () => {
  const [progress, setProgress] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion()) {
      markIntroDone();
      setGone(true);
      return;
    }
    document.body.style.overflow = "hidden";
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / DURATION);
      setProgress(1 - Math.pow(1 - t, 3));
      if (t < 1) raf = requestAnimationFrame(tick);
      else {
        setLeaving(true);
        document.body.style.overflow = "";
        window.setTimeout(markIntroDone, 250);
        window.setTimeout(() => setGone(true), 1100);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      document.body.style.overflow = "";
    };
  }, []);

  if (gone) return null;

  return (
    <Overlay $leaving={leaving} aria-hidden>
      <Panel $leaving={leaving} $side="top" />
      <Panel $leaving={leaving} $side="bottom" />
      <Center $leaving={leaving}>
        <Mark>
          <img src={Logo} alt="" />
        </Mark>
        <Bar>
          <i style={{ transform: `scaleX(${progress})` }} />
        </Bar>
        <Count>{String(Math.round(progress * 100)).padStart(3, "0")}%</Count>
      </Center>
    </Overlay>
  );
};

export default Preloader;
