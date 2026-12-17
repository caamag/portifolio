import styled, { keyframes } from "styled-components";
import { FiCheck } from "react-icons/fi";
import { theme } from "../global/theme";
import { Container, Section, Card, tiltable, spinAngle } from "../global/styles";
import { SERVICE_ICONS } from "../data/content";
import { useLang } from "../i18n/context";
import { highlight } from "../i18n/highlight";
import SectionHeading from "../components/SectionHeading";
import Reveal from "../components/Reveal";

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;

  @media (max-width: 980px) {
    grid-template-columns: repeat(2, 1fr);
  }
  @media (max-width: 640px) {
    grid-template-columns: 1fr;
  }
`;

const iconGlow = keyframes`
  0%, 100% { box-shadow: 0 0 0 0 rgba(34, 211, 238, 0); }
  50%      { box-shadow: 0 0 28px -4px rgba(34, 211, 238, 0.55); }
`;

const ServiceCard = styled(Card)`
  ${tiltable("-8px")};
  height: 100%;
  overflow: hidden;

  &::before {
    content: "";
    position: absolute;
    inset: 0;
    background: radial-gradient(
      420px circle at var(--px, 0%) var(--py, 0%),
      rgba(34, 211, 238, 0.13),
      transparent 60%
    );
    opacity: 0;
    transition: opacity 250ms ease;
    pointer-events: none;
  }

  &:hover {
    border-color: rgba(34, 211, 238, 0.35);
    box-shadow: 0 30px 60px -30px rgba(34, 211, 238, 0.45);
  }
  &:hover::before {
    opacity: 1;
  }

  > * {
    position: relative;
  }

  .icon {
    width: 52px;
    height: 52px;
    border-radius: 14px;
    display: grid;
    place-items: center;
    font-size: 22px;
    color: ${theme.accent};
    background: linear-gradient(135deg, rgba(34, 211, 238, 0.16), rgba(129, 140, 248, 0.12));
    border: 1px solid rgba(34, 211, 238, 0.25);
    margin-bottom: 22px;
    position: relative;
    animation: ${iconGlow} 3.5s ease-in-out infinite;
    animation-delay: calc(var(--i, 0) * 0.6s);
    transition: transform 600ms cubic-bezier(0.34, 1.56, 0.64, 1), background 300ms, color 300ms;
    transform: scale(0) rotate(-90deg);

    /* rotating ring */
    &::after {
      content: "";
      position: absolute;
      inset: -5px;
      border-radius: 18px;
      padding: 1px;
      background: conic-gradient(from var(--angle), transparent 0 70%, ${theme.accent});
      -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
      -webkit-mask-composite: xor;
      mask-composite: exclude;
      opacity: 0;
      transition: opacity 300ms;
      animation: ${spinAngle} 2.5s linear infinite;
    }
  }

  .is-visible & .icon {
    transform: none;
    transition-delay: 250ms;
  }

  &:hover .icon {
    transform: translateZ(30px) rotate(-8deg) scale(1.08);
    background: ${theme.accent};
    color: #04121a;
    transition-delay: 0ms;
  }
  &:hover .icon::after {
    opacity: 1;
  }

  h3 {
    transition: color 250ms;
  }
  &:hover h3 {
    color: ${theme.accent};
  }

  h3 {
    font-size: 19px;
    font-weight: 700;
    margin-bottom: 10px;
  }

  p {
    color: ${theme.muted};
    font-size: 15px;
    margin-bottom: 20px;
  }

  ul {
    list-style: none;
    display: grid;
    gap: 8px;
  }

  li {
    display: flex;
    align-items: center;
    gap: 10px;
    font-size: 14px;
    color: ${theme.text};
    opacity: 0;
    transform: translateX(-14px);
    transition: opacity 500ms ease, transform 600ms cubic-bezier(0.16, 1, 0.3, 1);
    transition-delay: calc(450ms + var(--b) * 90ms);
  }

  .is-visible & li {
    opacity: 1;
    transform: none;
  }

  li {

    svg {
      color: ${theme.success};
      flex-shrink: 0;
    }
  }
`;

const Services = () => {
  const { t } = useLang();
  return (
  <Section id="servicos" style={{ background: "rgba(10, 15, 28, 0.4)" }}>
    <Container>
      <SectionHeading
        center
        eyebrow={t.services.eyebrow}
        title={highlight(t.services.title)}
        subtitle={t.services.subtitle}
      />
      <Grid>
        {t.services.items.map(({ title, description, bullets }, i) => {
          const Icon = SERVICE_ICONS[i];
          return (
          <Reveal key={i} delay={(i % 3) * 110} variant={(["left", "up", "right"] as const)[i % 3]}>
            <ServiceCard data-tilt="10" style={{ ["--i" as string]: i }}>
              <div className="icon">
                <Icon />
              </div>
              <h3>{title}</h3>
              <p>{description}</p>
              <ul>
                {bullets.map((b, bi) => (
                  <li key={b} style={{ ["--b" as string]: bi }}>
                    <FiCheck /> {b}
                  </li>
                ))}
              </ul>
            </ServiceCard>
          </Reveal>
          );
        })}
      </Grid>
    </Container>
  </Section>
  );
};

export default Services;
