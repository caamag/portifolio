import styled from "styled-components";
import type { ReactNode } from "react";
import { theme } from "../global/theme";
import Reveal from "./Reveal";
import SplitText from "../fx/SplitText";
import Scramble from "../fx/Scramble";

const Wrapper = styled.div<{ $center: boolean }>`
  max-width: 680px;
  margin: ${(p) => (p.$center ? "0 auto 56px" : "0 0 56px")};
  text-align: ${(p) => (p.$center ? "center" : "left")};
`;

export const Eyebrow = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-family: "JetBrains Mono", monospace;
  font-size: 12px;
  font-weight: 500;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: ${theme.accent};
  margin-bottom: 14px;

  &::before {
    content: "";
    width: 18px;
    height: 1px;
    background: ${theme.accent};
    box-shadow: 0 0 8px ${theme.accent};
    transform: scaleX(0);
    transform-origin: 0 50%;
    transition: transform 700ms 150ms cubic-bezier(0.16, 1, 0.3, 1);
  }

  .is-visible &::before {
    transform: scaleX(1);
  }
`;

const Title = styled.h2`
  font-size: clamp(30px, 4vw, 44px);
  line-height: 1.15;
  font-weight: 700;
  letter-spacing: -0.02em;
`;

const Subtitle = styled.p`
  margin-top: 16px;
  color: ${theme.muted};
  font-size: 17px;
  opacity: 0;
  transform: translateY(14px);
  transition: opacity 900ms 450ms ease, transform 900ms 450ms cubic-bezier(0.16, 1, 0.3, 1);

  .is-visible & {
    opacity: 1;
    transform: none;
  }
`;

type Props = {
  eyebrow: string;
  title: ReactNode;
  subtitle?: string;
  center?: boolean;
};

const SectionHeading = ({ eyebrow, title, subtitle, center = false }: Props) => (
  <Reveal duration={500}>
    <Wrapper $center={center}>
      <Eyebrow>
        <Scramble text={eyebrow} />
      </Eyebrow>
      <Title>
        <SplitText delay={120}>{title}</SplitText>
      </Title>
      {subtitle && <Subtitle>{subtitle}</Subtitle>}
    </Wrapper>
  </Reveal>
);

export default SectionHeading;
