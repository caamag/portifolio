import styled, { createGlobalStyle, css, keyframes } from "styled-components";
import { theme } from "./theme";

export const shimmer = keyframes`
  to { background-position: 200% center; }
`;

export const sweep = keyframes`
  0%   { transform: translateX(-120%) skewX(-20deg); }
  60%, 100% { transform: translateX(320%) skewX(-20deg); }
`;

export const floatY = keyframes`
  0%, 100% { transform: translate3d(0, 0, 0); }
  50%      { transform: translate3d(0, -10px, 0); }
`;

export const spinAngle = keyframes`
  to { --angle: 360deg; }
`;

export const GobalStyle = createGlobalStyle`
  @property --angle {
    syntax: "<angle>";
    initial-value: 0deg;
    inherits: false;
  }

  *, *::before, *::after {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }

  html {
    scroll-behavior: smooth;
    scroll-padding-top: 88px;
  }

  body {
    font-family: "Plus Jakarta Sans", system-ui, -apple-system, sans-serif;
    background-color: ${theme.bg};
    background-image:
      radial-gradient(900px 600px at 85% -10%, rgba(34, 211, 238, 0.10), transparent 60%),
      radial-gradient(800px 600px at -10% 30%, rgba(129, 140, 248, 0.08), transparent 60%);
    background-repeat: no-repeat;
    color: ${theme.text};
    font-size: 16px;
    line-height: 1.6;
    -webkit-font-smoothing: antialiased;
    overflow-x: hidden;
  }

  /* off-screen reveal offsets must never cause sideways scrolling (iOS ignores body overflow-x) */
  main { overflow-x: clip; }

  img { display: block; max-width: 100%; }
  a { color: inherit; text-decoration: none; }
  button, input, textarea { font: inherit; color: inherit; }
  button { cursor: pointer; border: 0; background: none; }

  ::selection { background: rgba(34, 211, 238, 0.3); }

  /* custom cursor (desktop only) replaces the native one */
  html.has-cursor,
  html.has-cursor * {
    cursor: none !important;
  }
  html.has-cursor input,
  html.has-cursor textarea {
    cursor: text !important;
  }
  html.has-cursor select {
    cursor: pointer !important;
  }

  ::-webkit-scrollbar { width: 10px; }
  ::-webkit-scrollbar-track { background: ${theme.bg}; }
  ::-webkit-scrollbar-thumb {
    background: linear-gradient(180deg, ${theme.accent}, ${theme.accent2});
    border-radius: 10px;
    border: 3px solid ${theme.bg};
  }

  :focus-visible {
    outline: 2px solid ${theme.accent};
    outline-offset: 3px;
    border-radius: 6px;
  }

  @media (prefers-reduced-motion: reduce) {
    html { scroll-behavior: auto; }
  }
`;

export const Container = styled.div`
  width: 100%;
  max-width: ${theme.maxWidth};
  margin: 0 auto;
  padding: 0 24px;

  @media (max-width: 600px) {
    padding: 0 16px;
  }
`;

export const Section = styled.section`
  padding: 110px 0;

  @media (max-width: 800px) {
    padding: 80px 0;
  }
`;

export const GradientText = styled.span`
  background: linear-gradient(90deg, #22d3ee 0%, #818cf8 50%, #22d3ee 100%);
  background-size: 200% auto;
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  animation: ${shimmer} 5s linear infinite;
`;

/**
 * 3D tilt + cursor spotlight for elements marked with `data-tilt`
 * (variables are set by fx/PointerFx). Uses ::after for the glowing border.
 */
export const tiltable = (lift = "-6px") => css`
  position: relative;
  transform: perspective(1000px) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg))
    translate3d(0, var(--lift, 0px), 0);
  transition: transform 400ms cubic-bezier(0.16, 1, 0.3, 1), border-color 250ms ease,
    box-shadow 250ms ease;
  transform-style: preserve-3d;

  &.is-hovered,
  &:hover {
    --lift: ${lift};
    transition: transform 120ms ease-out, border-color 250ms ease, box-shadow 250ms ease;
  }

  &::after {
    content: "";
    position: absolute;
    inset: 0;
    z-index: 3;
    border-radius: inherit;
    padding: 1px;
    background: radial-gradient(
      320px circle at var(--px, 50%) var(--py, 50%),
      rgba(34, 211, 238, 0.95),
      rgba(129, 140, 248, 0.5) 40%,
      transparent 70%
    );
    -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
    -webkit-mask-composite: xor;
    mask-composite: exclude;
    opacity: 0;
    transition: opacity 300ms ease;
    pointer-events: none;
  }

  &.is-hovered::after {
    opacity: 1;
  }
`;

/** Soft light that follows the cursor inside a `data-tilt` element. */
export const spotlight = css`
  background-image: radial-gradient(
    500px circle at var(--px, 50%) var(--py, 0%),
    rgba(34, 211, 238, 0.09),
    transparent 45%
  );
`;

export const glass = css`
  background: ${theme.surface};
  border: 1px solid ${theme.border};
  border-radius: ${theme.radius};
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
`;

export const Card = styled.div`
  ${glass};
  padding: 28px;
`;

const buttonBase = css`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  height: 50px;
  padding: 0 26px;
  border-radius: 12px;
  font-weight: 600;
  font-size: 15px;
  white-space: nowrap;
  position: relative;
  overflow: hidden;
  isolation: isolate;
  transform: translate3d(var(--mx, 0px), calc(var(--my, 0px) + var(--lift, 0px)), 0);
  transition: transform 300ms cubic-bezier(0.16, 1, 0.3, 1), box-shadow 180ms ease,
    background 180ms ease, border-color 180ms ease;

  svg {
    font-size: 18px;
    transition: transform 180ms ease;
  }

  /* light sweep */
  &::before {
    content: "";
    position: absolute;
    top: 0;
    bottom: 0;
    left: 0;
    width: 40%;
    z-index: -1;
    background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.35), transparent);
    transform: translateX(-120%) skewX(-20deg);
    pointer-events: none;
  }

  &:hover {
    --lift: -3px;
  }

  &:hover::before {
    animation: ${sweep} 900ms ease;
  }

  &:hover svg {
    transform: translateX(3px);
  }
`;

export const PrimaryButton = styled.a`
  ${buttonBase};
  background: linear-gradient(135deg, #22d3ee 0%, #818cf8 50%, #22d3ee 100%);
  background-size: 200% 200%;
  animation: ${shimmer} 6s linear infinite;
  color: #04121a;
  box-shadow: 0 10px 30px -10px rgba(34, 211, 238, 0.6);

  &:hover {
    box-shadow: 0 16px 40px -10px rgba(34, 211, 238, 0.75);
  }
`;

export const GhostButton = styled.a`
  ${buttonBase};
  border: 1px solid ${theme.borderStrong};
  background: rgba(15, 23, 42, 0.4);
  color: ${theme.text};

  &:hover {
    border-color: ${theme.accent};
    background: rgba(34, 211, 238, 0.06);
  }
`;
