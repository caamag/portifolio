import { useEffect, useRef } from "react";
import styled, { keyframes } from "styled-components";
import { prefersReducedMotion } from "./intro";

const drift1 = keyframes`
  0%, 100% { transform: translate3d(0, 0, 0) scale(1); }
  33%      { transform: translate3d(-8vw, 10vh, 0) scale(1.15); }
  66%      { transform: translate3d(6vw, -6vh, 0) scale(0.9); }
`;
const drift2 = keyframes`
  0%, 100% { transform: translate3d(0, 0, 0) scale(1); }
  50%      { transform: translate3d(12vw, -12vh, 0) scale(1.2); }
`;
const drift3 = keyframes`
  0%, 100% { transform: translate3d(0, 0, 0) scale(1.1); }
  50%      { transform: translate3d(-10vw, -8vh, 0) scale(0.85); }
`;

const Layer = styled.div`
  position: fixed;
  inset: 0;
  z-index: -1;
  overflow: hidden;
  pointer-events: none;

  .blob {
    position: absolute;
    border-radius: 50%;
    filter: blur(80px);
    opacity: 0.55;
    will-change: transform;
  }
  .b1 {
    width: 46vw;
    height: 46vw;
    top: -12vw;
    right: -10vw;
    background: radial-gradient(circle, rgba(34, 211, 238, 0.32), transparent 65%);
    animation: ${drift1} 26s ease-in-out infinite;
  }
  .b2 {
    width: 40vw;
    height: 40vw;
    top: 35vh;
    left: -14vw;
    background: radial-gradient(circle, rgba(129, 140, 248, 0.3), transparent 65%);
    animation: ${drift2} 32s ease-in-out infinite;
  }
  .b3 {
    width: 34vw;
    height: 34vw;
    bottom: -14vw;
    right: 10vw;
    background: radial-gradient(circle, rgba(52, 211, 153, 0.14), transparent 65%);
    animation: ${drift3} 38s ease-in-out infinite;
  }

  canvas {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    opacity: 0.7;
  }

  /* film grain */
  &::after {
    content: "";
    position: absolute;
    inset: -50%;
    opacity: 0.05;
    background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>");
  }
`;

type P = { x: number; y: number; vx: number; vy: number; r: number };

/**
 * Fixed, full-page backdrop: drifting aurora blobs plus a particle
 * "constellation" that links nearby points and is pushed by the cursor.
 */
const Background = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || prefersReducedMotion()) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    let w = 0;
    let h = 0;
    let particles: P[] = [];
    const mouse = { x: -9999, y: -9999 };
    let raf = 0;
    let scrollY = window.scrollY;

    const resize = () => {
      const widthChanged = window.innerWidth !== w;
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      // mobile toolbars change the height on scroll; don't reshuffle for that
      if (!widthChanged && particles.length) return;
      const count = Math.min(90, Math.floor((w * h) / 16000));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        r: Math.random() * 1.4 + 0.4,
      }));
    };

    const LINK = 130;
    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      const dy = (window.scrollY - scrollY) * 0.15;
      scrollY = window.scrollY;

      for (const p of particles) {
        // cursor repulsion
        const mx = p.x - mouse.x;
        const my = p.y - mouse.y;
        const md = mx * mx + my * my;
        if (md < 150 * 150) {
          const f = (1 - Math.sqrt(md) / 150) * 0.6;
          p.vx += (mx / (Math.sqrt(md) + 0.01)) * f;
          p.vy += (my / (Math.sqrt(md) + 0.01)) * f;
        }
        p.vx *= 0.96;
        p.vy *= 0.96;
        p.vx += (Math.random() - 0.5) * 0.02;
        p.vy += (Math.random() - 0.5) * 0.02;
        p.x += p.vx;
        p.y += p.vy - dy; // subtle parallax with scroll
        if (p.x < -20) p.x = w + 20;
        if (p.x > w + 20) p.x = -20;
        if (p.y < -20) p.y = h + 20;
        if (p.y > h + 20) p.y = -20;
      }

      for (let i = 0; i < particles.length; i++) {
        const a = particles[i];
        for (let j = i + 1; j < particles.length; j++) {
          const b = particles[j];
          const dx = a.x - b.x;
          const dy2 = a.y - b.y;
          const d = dx * dx + dy2 * dy2;
          if (d < LINK * LINK) {
            const o = (1 - Math.sqrt(d) / LINK) * 0.22;
            ctx.strokeStyle = `rgba(56, 189, 248, ${o})`;
            ctx.lineWidth = 0.6;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
        // links to the cursor
        const cx = a.x - mouse.x;
        const cy = a.y - mouse.y;
        const cd = cx * cx + cy * cy;
        if (cd < 200 * 200) {
          ctx.strokeStyle = `rgba(129, 140, 248, ${(1 - Math.sqrt(cd) / 200) * 0.45})`;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.stroke();
        }
      }

      for (const p of particles) {
        ctx.fillStyle = "rgba(186, 230, 253, 0.75)";
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      raf = requestAnimationFrame(draw);
    };

    const onMove = (e: PointerEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };
    const onOut = () => {
      mouse.x = mouse.y = -9999;
    };
    const onVisibility = () => {
      cancelAnimationFrame(raf);
      if (!document.hidden) raf = requestAnimationFrame(draw);
    };

    resize();
    raf = requestAnimationFrame(draw);
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("mouseleave", onOut);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("mouseleave", onOut);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <Layer aria-hidden>
      <div className="blob b1" />
      <div className="blob b2" />
      <div className="blob b3" />
      <canvas ref={canvasRef} />
    </Layer>
  );
};

export default Background;
