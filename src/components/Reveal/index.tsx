import type { ReactNode } from "react";
import styled, { css } from "styled-components";
import { useInView } from "../../fx/useInView";

export type RevealVariant = "up" | "down" | "left" | "right" | "scale" | "flip" | "zoom";

const hidden: Record<RevealVariant, string> = {
  up: "translate3d(0, 48px, 0)",
  down: "translate3d(0, -48px, 0)",
  left: "translate3d(-64px, 0, 0)",
  right: "translate3d(64px, 0, 0)",
  scale: "scale(0.9)",
  flip: "perspective(1200px) rotateX(24deg) translate3d(0, 60px, 0)",
  zoom: "scale(1.08)",
};

const Wrapper = styled.div<{ $variant: RevealVariant; $delay: number; $duration: number }>`
  height: 100%;
  opacity: 0;
  filter: blur(10px);
  transform: ${(p) => hidden[p.$variant]};
  transform-origin: 50% 100%;
  transition:
    opacity ${(p) => p.$duration}ms ease,
    filter ${(p) => p.$duration}ms ease,
    transform ${(p) => p.$duration + 200}ms cubic-bezier(0.16, 1, 0.3, 1);
  transition-delay: ${(p) => p.$delay}ms;

  ${(p) =>
    p.$variant === "flip" &&
    css`
      transform-origin: 50% 0%;
    `}

  &.is-visible {
    opacity: 1;
    /* "none" (not blur(0)/translate(0)) so glass children keep backdrop-filter */
    filter: none;
    transform: none;
  }
`;

type Props = {
  children: ReactNode;
  delay?: number;
  duration?: number;
  variant?: RevealVariant;
  className?: string;
};

/**
 * Animates its children in the first time they scroll into view.
 * Adds an `is-visible` class so descendants can run their own staggered
 * animations with `.is-visible &` selectors.
 */
const Reveal = ({ children, delay = 0, duration = 800, variant = "up", className }: Props) => {
  const [ref, visible] = useInView<HTMLDivElement>();

  return (
    <Wrapper
      ref={ref}
      $variant={variant}
      $delay={delay}
      $duration={duration}
      className={[className, visible ? "is-visible" : ""].filter(Boolean).join(" ")}
    >
      {children}
    </Wrapper>
  );
};

export default Reveal;
