import styled, { keyframes } from "styled-components";
import { theme } from "../global/theme";
import { Container, Section } from "../global/styles";
import { PROCESS_ICONS } from "../data/content";
import { useLang } from "../i18n/context";
import { highlight } from "../i18n/highlight";
import SectionHeading from "../components/SectionHeading";
import Reveal from "../components/Reveal";
import { useInView } from "../fx/useInView";

const travel = keyframes`
  from { left: 8%; opacity: 0; }
  10%  { opacity: 1; }
  90%  { opacity: 1; }
  to   { left: 92%; opacity: 0; }
`;

const ripple = keyframes`
  0%   { transform: scale(1); opacity: 0.7; }
  100% { transform: scale(1.7); opacity: 0; }
`;

const Steps = styled.ol`
  position: relative;
  list-style: none;
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  gap: 20px;

  /* connecting line */
  &::before {
    content: "";
    position: absolute;
    top: 36px;
    left: 8%;
    right: 8%;
    height: 1px;
    background: linear-gradient(90deg, transparent, rgba(34, 211, 238, 0.5), rgba(129, 140, 248, 0.5), transparent);
    transform: scaleX(0);
    transform-origin: 0 50%;
    transition: transform 1800ms cubic-bezier(0.65, 0, 0.35, 1);
  }

  &.on::before {
    transform: none;
  }

  /* comet travelling along the line */
  &::after {
    content: "";
    position: absolute;
    top: 35px;
    width: 80px;
    height: 3px;
    margin-left: -40px;
    border-radius: 3px;
    background: linear-gradient(90deg, transparent, ${theme.accent});
    box-shadow: 0 0 14px ${theme.accent};
    opacity: 0;
  }

  &.on::after {
    animation: ${travel} 3.6s 1.8s ease-in-out infinite;
  }

  @media (max-width: 980px) {
    grid-template-columns: repeat(3, 1fr);
    row-gap: 44px;
    &::before,
    &::after { display: none; }
  }
  @media (max-width: 560px) {
    grid-template-columns: 1fr;
    row-gap: 0;
  }
`;

const Step = styled.li`
  position: relative;
  text-align: center;

  .icon {
    position: relative;
    width: 72px;
    height: 72px;
    margin: 0 auto 18px;
    border-radius: 50%;
    display: grid;
    place-items: center;
    font-size: 24px;
    color: ${theme.accent};
    background: ${theme.bgSoft};
    border: 1px solid rgba(34, 211, 238, 0.35);
    box-shadow: 0 0 0 6px ${theme.bg}, 0 0 30px -6px rgba(34, 211, 238, 0.5);
    transition: transform 400ms cubic-bezier(0.34, 1.56, 0.64, 1), background 250ms ease,
      color 250ms ease, box-shadow 250ms ease;

    /* ripple pulse, staggered so it "travels" across the steps */
    &::before {
      content: "";
      position: absolute;
      inset: 0;
      border-radius: 50%;
      border: 1px solid ${theme.accent};
      opacity: 0;
      animation: ${ripple} 3.6s ease-out infinite;
      animation-delay: calc(2s + var(--i) * 0.6s);
    }

    svg {
      transition: transform 500ms cubic-bezier(0.34, 1.56, 0.64, 1);
    }
  }

  &:hover .icon {
    transform: translateY(-6px) scale(1.08);
    background: ${theme.accent};
    color: #04121a;
    box-shadow: 0 0 0 6px ${theme.bg}, 0 0 40px -2px rgba(34, 211, 238, 0.8);
  }
  &:hover .icon svg {
    transform: rotate(360deg);
  }

  .num {
    display: inline-block;
    transition: transform 300ms, color 300ms;
  }
  &:hover .num {
    color: ${theme.accent};
    transform: scale(1.2);
  }

  .num {
    font-family: "JetBrains Mono", monospace;
    font-size: 12px;
    color: ${theme.subtle};
  }

  h3 {
    font-size: 17px;
    font-weight: 700;
    margin: 4px 0 8px;
  }

  p {
    font-size: 14px;
    color: ${theme.muted};
  }

  @media (max-width: 560px) {
    display: grid;
    grid-template-columns: 56px 1fr;
    column-gap: 18px;
    text-align: left;
    padding-bottom: 28px;

    .icon {
      grid-row: span 3;
      width: 56px;
      height: 56px;
      font-size: 20px;
      margin: 0;
    }

    &:not(:last-child)::after {
      content: "";
      position: absolute;
      left: 28px;
      top: 64px;
      bottom: 6px;
      width: 1px;
      background: rgba(34, 211, 238, 0.3);
      transform: scaleY(0);
      transform-origin: 50% 0;
      transition: transform 900ms 300ms cubic-bezier(0.65, 0, 0.35, 1);
    }

    .is-visible &:not(:last-child)::after {
      transform: none;
    }
  }
`;

const Process = () => {
  const { t } = useLang();
  const [ref, on] = useInView<HTMLOListElement>({ threshold: 0.3 });
  return (
  <Section id="processo" style={{ background: "rgba(10, 15, 28, 0.4)" }}>
    <Container>
      <SectionHeading
        center
        eyebrow={t.process.eyebrow}
        title={highlight(t.process.title)}
        subtitle={t.process.subtitle}
      />
      <Steps ref={ref} className={on ? "on" : ""}>
        {t.process.items.map(({ title, description }, i) => {
          const Icon = PROCESS_ICONS[i];
          return (
          <Reveal key={i} delay={i * 140} variant="scale">
            <Step style={{ ["--i" as string]: i }}>
              <div className="icon">
                <Icon />
              </div>
              <span className="num">{String(i + 1).padStart(2, "0")}</span>
              <h3>{title}</h3>
              <p>{description}</p>
            </Step>
          </Reveal>
          );
        })}
      </Steps>
    </Container>
  </Section>
  );
};

export default Process;
