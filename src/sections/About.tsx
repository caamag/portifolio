import styled, { keyframes } from "styled-components";
import { FiBriefcase, FiMapPin, FiCalendar, FiCircle } from "react-icons/fi";
import { FiArrowUpRight } from "react-icons/fi";
import { theme } from "../global/theme";
import { Container, Section, Card, GradientText, GhostButton, tiltable, spotlight } from "../global/styles";
import { LINKS, STACK_GROUPS } from "../data/content";
import SectionHeading from "../components/SectionHeading";
import Reveal from "../components/Reveal";

const Grid = styled.div`
  display: grid;
  grid-template-columns: 1.15fr 0.85fr;
  gap: 24px;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
  }
`;

const wave = keyframes`
  0%, 60%, 100% { transform: rotate(0deg); }
  10%, 30% { transform: rotate(16deg); }
  20%      { transform: rotate(-8deg); }
  40%      { transform: rotate(-4deg); }
  50%      { transform: rotate(10deg); }
`;

const ping = keyframes`
  0%   { box-shadow: 0 0 0 0 rgba(52, 211, 153, 0.55); }
  100% { box-shadow: 0 0 0 10px rgba(52, 211, 153, 0); }
`;

const Story = styled(Card)`
  ${tiltable("-4px")};
  ${spotlight};
  height: 100%;
  display: flex;
  flex-direction: column;

  .wave {
    display: inline-block;
    transform-origin: 70% 80%;
    animation: ${wave} 2.6s ease-in-out infinite;
  }

  > p {
    opacity: 0;
    transform: translateY(12px);
    transition: opacity 800ms ease, transform 800ms cubic-bezier(0.16, 1, 0.3, 1);
  }
  > p:nth-of-type(1) { transition-delay: 250ms; }
  > p:nth-of-type(2) { transition-delay: 400ms; }
  .is-visible & > p {
    opacity: 1;
    transform: none;
  }

  h3 {
    font-size: 22px;
    font-weight: 700;
    margin-bottom: 16px;
  }

  p {
    color: ${theme.muted};
    margin-bottom: 14px;

    strong {
      color: ${theme.text};
      font-weight: 600;
    }
  }
`;

const InfoGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 18px;
  margin: 14px 0 28px;
  padding-top: 24px;
  border-top: 1px solid ${theme.border};

  @media (max-width: 480px) {
    grid-template-columns: 1fr;
  }
`;

const Info = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  opacity: 0;
  transform: translateX(-20px);
  transition: opacity 600ms ease, transform 700ms cubic-bezier(0.16, 1, 0.3, 1);
  transition-delay: calc(500ms + var(--d, 0) * 110ms);

  .is-visible & {
    opacity: 1;
    transform: none;
  }

  &:hover .icon {
    transform: rotate(-12deg) scale(1.1);
    border-color: rgba(34, 211, 238, 0.5);
    background: rgba(34, 211, 238, 0.1);
    box-shadow: 0 0 20px -6px ${theme.accent};
  }

  .icon {
    transition: transform 400ms cubic-bezier(0.34, 1.56, 0.64, 1), border-color 200ms, background 200ms,
      box-shadow 200ms;
    flex-shrink: 0;
    width: 40px;
    height: 40px;
    border-radius: 12px;
    border: 1px solid ${theme.border};
    display: grid;
    place-items: center;
    color: ${theme.accent};
  }

  small {
    display: block;
    font-size: 12px;
    color: ${theme.subtle};
  }

  span {
    font-size: 14px;
    font-weight: 600;
  }

  .online {
    color: ${theme.success};
    display: inline-flex;
    align-items: center;
    gap: 6px;
    svg {
      fill: currentColor;
      font-size: 8px;
      border-radius: 50%;
      animation: ${ping} 1.6s ease-out infinite;
    }
  }
`;

const Buttons = styled.div`
  margin-top: auto;
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
`;

const StackCard = styled(Card)`
  ${tiltable("-4px")};
  ${spotlight};
  height: 100%;

  h3 {
    font-size: 18px;
    font-weight: 700;
    margin-bottom: 6px;
  }

  > p {
    color: ${theme.muted};
    font-size: 14px;
    margin-bottom: 22px;
  }
`;

const Group = styled.div`
  & + & {
    margin-top: 22px;
  }

  h4 {
    font-family: "JetBrains Mono", monospace;
    font-size: 11px;
    font-weight: 500;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: ${theme.subtle};
    margin-bottom: 10px;
  }
`;

const Chips = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`;

const Chip = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 12px;
  border-radius: 10px;
  border: 1px solid ${theme.border};
  background: rgba(15, 23, 42, 0.6);
  font-size: 13px;
  font-weight: 500;

  opacity: 0;
  transform: translate3d(0, 16px, 0) scale(0.9);
  transition: opacity 500ms ease, transform 600ms cubic-bezier(0.34, 1.56, 0.64, 1),
    border-color 200ms, background 200ms, box-shadow 200ms, color 200ms;
  transition-delay: calc(var(--d, 0) * 1ms);

  .is-visible & {
    opacity: 1;
    transform: none;
  }

  svg {
    font-size: 16px;
    color: ${theme.accent};
    transition: transform 400ms cubic-bezier(0.34, 1.56, 0.64, 1);
  }

  &:hover {
    border-color: rgba(34, 211, 238, 0.45);
    background: rgba(34, 211, 238, 0.08);
    box-shadow: 0 8px 24px -10px rgba(34, 211, 238, 0.6);
    transform: translateY(-3px);
    transition-delay: 0ms;
  }
  &:hover svg {
    transform: rotate(-12deg) scale(1.2);
  }
`;

const About = () => (
  <Section id="sobre">
    <Container>
      <SectionHeading
        eyebrow="Sobre mim"
        title={
          <>
            Tecnologia a serviço do <GradientText>seu negócio</GradientText>
          </>
        }
        subtitle="Mais do que escrever código, eu entrego soluções que resolvem problemas reais e trazem retorno."
      />

      <Grid>
        <Reveal variant="left">
          <Story data-tilt="3">
            <h3>Olá, eu sou o Caio <span className="wave">👋</span></h3>
            <p>
              Iniciei minha jornada em 2023 como desenvolvedor Front-end e consultor Zendesk,
              unindo a criação de soluções personalizadas — automações, gatilhos e configurações
              nativas — ao desenvolvimento de interfaces com <strong>React</strong>. Com o tempo,
              me dediquei totalmente ao desenvolvimento, expandindo para{" "}
              <strong>React Native</strong> e back-end com <strong>Node.js</strong>.
            </p>
            <p>
              Hoje atuo na <strong>BCR.CX</strong>, onde sou responsável pelo front-end de diversos
              produtos, com foco em aplicações que rodam dentro da Zendesk e integrações com APIs
              e fluxos de atendimento.
            </p>

            <InfoGrid>
              <Info style={{ ["--d" as string]: 0 }}>
                <div className="icon"><FiBriefcase /></div>
                <div>
                  <small>Atuação</small>
                  <span>Desenvolvedor Full-stack</span>
                </div>
              </Info>
              <Info style={{ ["--d" as string]: 1 }}>
                <div className="icon"><FiMapPin /></div>
                <div>
                  <small>Localização</small>
                  <span>Brasil · Remoto</span>
                </div>
              </Info>
              <Info style={{ ["--d" as string]: 2 }}>
                <div className="icon"><FiCalendar /></div>
                <div>
                  <small>Desenvolvendo desde</small>
                  <span>2023</span>
                </div>
              </Info>
              <Info style={{ ["--d" as string]: 3 }}>
                <div className="icon"><FiCircle /></div>
                <div>
                  <small>Disponibilidade</small>
                  <span className="online"><FiCircle /> Aberto a projetos</span>
                </div>
              </Info>
            </InfoGrid>

            <Buttons>
              <GhostButton href={LINKS.linkedin} target="_blank" rel="noreferrer" data-magnetic="0.3">
                LinkedIn <FiArrowUpRight />
              </GhostButton>
              <GhostButton href={LINKS.github} target="_blank" rel="noreferrer" data-magnetic="0.3">
                GitHub <FiArrowUpRight />
              </GhostButton>
            </Buttons>
          </Story>
        </Reveal>

        <Reveal delay={120} variant="right">
          <StackCard data-tilt="3">
            <h3>Minha stack</h3>
            <p>Ferramentas modernas para entregar produtos rápidos, seguros e fáceis de manter.</p>
            {STACK_GROUPS.map((group, g) => (
              <Group key={group.title}>
                <h4>{group.title}</h4>
                <Chips>
                  {group.items.map(({ name, icon: Icon }, i) => (
                    <Chip key={name} style={{ ["--d" as string]: 350 + g * 180 + i * 55 }}>
                      <Icon /> {name}
                    </Chip>
                  ))}
                </Chips>
              </Group>
            ))}
          </StackCard>
        </Reveal>
      </Grid>
    </Container>
  </Section>
);

export default About;
