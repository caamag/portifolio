import { useEffect, useRef, useState } from "react";
import styled from "styled-components";
import { FiArrowUpRight } from "react-icons/fi";
import { theme } from "../global/theme";
import { hasFinePointer, prefersReducedMotion } from "./intro";

const Dot = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  z-index: 999;
  width: 6px;
  height: 6px;
  margin: -3px 0 0 -3px;
  border-radius: 50%;
  background: ${theme.accent};
  box-shadow: 0 0 10px ${theme.accent};
  pointer-events: none;
  transition: opacity 200ms, width 200ms, height 200ms, margin 200ms;

  &.hover {
    opacity: 0;
  }
  &.hidden {
    opacity: 0;
  }
`;

const Ring = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  z-index: 998;
  width: 38px;
  height: 38px;
  margin: -19px 0 0 -19px;
  border-radius: 50%;
  border: 1px solid rgba(34, 211, 238, 0.55);
  pointer-events: none;
  display: grid;
  place-items: center;
  color: #04121a;
  font-size: 22px;
  transition: width 300ms cubic-bezier(0.16, 1, 0.3, 1), height 300ms cubic-bezier(0.16, 1, 0.3, 1),
    margin 300ms cubic-bezier(0.16, 1, 0.3, 1), background 300ms, border-color 300ms, opacity 200ms;

  svg {
    opacity: 0;
    transform: scale(0.4) rotate(-45deg);
    transition: opacity 250ms, transform 350ms cubic-bezier(0.16, 1, 0.3, 1);
  }

  &.hover {
    width: 64px;
    height: 64px;
    margin: -32px 0 0 -32px;
    background: rgba(34, 211, 238, 0.12);
    border-color: rgba(34, 211, 238, 0.9);
    backdrop-filter: blur(2px);
  }

  &.view {
    width: 84px;
    height: 84px;
    margin: -42px 0 0 -42px;
    background: ${theme.accent};
    border-color: ${theme.accent};
    mix-blend-mode: normal;

    svg {
      opacity: 1;
      transform: none;
    }
  }

  &.down {
    width: 28px;
    height: 28px;
    margin: -14px 0 0 -14px;
  }

  &.hidden {
    opacity: 0;
  }
`;

const INTERACTIVE = "a, button, [role='button'], label, [data-cursor]";
const TEXT_INPUT = "input, textarea, select";

/** Custom cursor: a precise dot plus a trailing ring that reacts to what it hovers. */
const Cursor = () => {
  const [enabled] = useState(() => hasFinePointer() && !prefersReducedMotion());
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!enabled) return;
    document.documentElement.classList.add("has-cursor");

    const pos = { x: -100, y: -100 };
    const ringPos = { x: -100, y: -100 };
    let raf = 0;

    const setState = (cls: string, on: boolean) => {
      dot.current?.classList.toggle(cls, on);
      ring.current?.classList.toggle(cls, on);
    };

    const onMove = (e: PointerEvent) => {
      pos.x = e.clientX;
      pos.y = e.clientY;
      const target = e.target as Element | null;
      const overInput = !!target?.closest(TEXT_INPUT);
      const interactive = target?.closest(INTERACTIVE);
      setState("hidden", overInput);
      setState("hover", !!interactive && !overInput);
      ring.current?.classList.toggle("view", interactive?.getAttribute("data-cursor") === "view");
    };
    const onDown = () => setState("down", true);
    const onUp = () => setState("down", false);
    const onLeave = () => setState("hidden", true);
    const onEnter = () => setState("hidden", false);

    const loop = () => {
      ringPos.x += (pos.x - ringPos.x) * 0.18;
      ringPos.y += (pos.y - ringPos.y) * 0.18;
      if (dot.current) dot.current.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`;
      if (ring.current) ring.current.style.transform = `translate3d(${ringPos.x}px, ${ringPos.y}px, 0)`;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    document.addEventListener("mouseleave", onLeave);
    document.addEventListener("mouseenter", onEnter);
    return () => {
      cancelAnimationFrame(raf);
      document.documentElement.classList.remove("has-cursor");
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("mouseenter", onEnter);
    };
  }, [enabled]);

  if (!enabled) return null;
  return (
    <>
      <Ring ref={ring} aria-hidden>
        <FiArrowUpRight />
      </Ring>
      <Dot ref={dot} aria-hidden />
    </>
  );
};

export default Cursor;
