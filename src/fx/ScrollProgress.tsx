import { useEffect, useRef } from "react";
import styled from "styled-components";
import { theme } from "../global/theme";

const Bar = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 60;
  height: 2px;
  background: ${theme.gradient};
  box-shadow: 0 0 12px rgba(34, 211, 238, 0.7);
  transform-origin: 0 50%;
  transform: scaleX(0);
  pointer-events: none;
`;

/** Thin gradient bar at the top showing how far down the page you are. */
const ScrollProgress = () => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? window.scrollY / max : 0;
      if (ref.current) ref.current.style.transform = `scaleX(${p})`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return <Bar ref={ref} aria-hidden />;
};

export default ScrollProgress;
