import { useEffect, useRef, type CSSProperties, type RefObject } from "react";
import styled, { keyframes } from "styled-components";
import { FiArrowRight, FiMessageCircle, FiZap, FiLayers } from "react-icons/fi";
import { FaGithub, FaLinkedinIn, FaWhatsapp } from "react-icons/fa";
import { theme } from "../global/theme";
import { Container, GradientText, PrimaryButton, GhostButton, glass, floatY, spinAngle } from "../global/styles";
import { LINKS, TECH, whatsappWithText } from "../data/content";
import Profile from "../assets/profile.jpeg";
import SplitText from "../fx/SplitText";
import CountUp from "../fx/CountUp";
import { useIntroDone, prefersReducedMotion } from "../fx/intro";

const fadeUp = keyframes`
  from { opacity: 0; transform: translateY(20px); }
  to   { opacity: 1; transform: translateY(0); }
`;

const popIn = keyframes`
  from { opacity: 0; transform: translate3d(0, 24px, 0) scale(0.4) rotate(-25deg); }
  to   { opacity: 1; transform: none; }
`;

const cardIn = keyframes`
  from { opacity: 0; scale: 0.6; filter: blur(12px); }
  to   { opacity: 1; scale: 1; filter: none; }
`;

const photoIn = keyframes`
  from { clip-path: inset(100% 0 0 0 round 28px); }
  to   { clip-path: inset(0 0 0 0 round 28px); }
`;

const kenBurns = keyframes`
  from { transform: scale(1.35); }
  to   { transform: scale(1); }
`;

const breathe = keyframes`
  0%, 100% { opacity: 0.75; transform: scale(1); }
  50%      { opacity: 1;    transform: scale(1.12); }
`;

const gridDrift = keyframes`
  from { background-position: 0 0, 0 0; }
  to   { background-position: 0 56px, 56px 0; }
`;

const beam = keyframes`
  0%   { transform: translateY(-30vh); opacity: 0; }
  10%  { opacity: 1; }
  80%  { opacity: 1; }
  100% { transform: translateY(110vh); opacity: 0; }
`;

const type = keyframes`
  from { clip-path: inset(0 100% 0 0); }
  to   { clip-path: inset(0 0 0 0); }
`;

const blink = keyframes`50% { opacity: 0; }`;

const sweepBadge = keyframes`
  0%   { transform: translateX(-150%); }
  50%, 100% { transform: translateX(300%); }
`;

const scan = keyframes`
  0%, 70% { transform: translateY(-100%); }
  100%    { transform: translateY(400%); }
`;

const wheel = keyframes`
  0%   { transform: translate(-50%, 0); opacity: 1; }
  80%  { transform: translate(-50%, 12px); opacity: 0; }
  100% { transform: translate(-50%, 0); opacity: 0; }
`;

const pulse = keyframes`
  0%   { box-shadow: 0 0 0 0 rgba(52, 211, 153, 0.6); }
  100% { box-shadow: 0 0 0 8px rgba(52, 211, 153, 0); }
`;

const Wrapper = styled.section`
  position: relative;
  min-height: 100vh;
  display: flex;
  align-items: center;
  padding: 130px 0 90px;
  overflow: hidden;

  &::before {
    content: "";
    position: absolute;
    inset: 0;
    background-image: linear-gradient(${theme.border} 1px, transparent 1px),
      linear-gradient(90deg, ${theme.border} 1px, transparent 1px);
    background-size: 56px 56px;
    mask-image: radial-gradient(ellipse 70% 60% at 50% 40%, #000 30%, transparent 75%);
    -webkit-mask-image: radial-gradient(ellipse 70% 60% at 50% 40%, #000 30%, transparent 75%);
    opacity: 0.45;
    pointer-events: none;
    animation: ${gridDrift} 6s linear infinite;
  }

  /* brighter grid revealed around the cursor */
  &::after {
    content: "";
    position: absolute;
    inset: 0;
    background-image: linear-gradient(rgba(34, 211, 238, 0.35) 1px, transparent 1px),
      linear-gradient(90deg, rgba(34, 211, 238, 0.35) 1px, transparent 1px);
    background-size: 56px 56px;
    mask-image: radial-gradient(240px circle at var(--sx, -999px) var(--sy, -999px), #000, transparent 70%);
    -webkit-mask-image: radial-gradient(240px circle at var(--sx, -999px) var(--sy, -999px), #000, transparent 70%);
    pointer-events: none;
    animation: ${gridDrift} 6s linear infinite;
  }
`;

const Beams = styled.div`
  position: absolute;
  inset: 0;
  pointer-events: none;
  overflow: hidden;

  i {
    position: absolute;
    top: 0;
    width: 1px;
    height: 140px;
    background: linear-gradient(180deg, transparent, ${theme.accent});
    box-shadow: 0 0 10px ${theme.accent};
    opacity: 0;
    animation: ${beam} 7s linear infinite;
  }
  i:nth-child(1) { left: calc(50% - 56px * 7); animation-delay: 0.5s; }
  i:nth-child(2) { left: calc(50% - 56px * 3); animation-delay: 3.2s; animation-duration: 9s; }
  i:nth-child(3) { left: calc(50% + 56px * 2); animation-delay: 1.8s; animation-duration: 6s; }
  i:nth-child(4) { left: calc(50% + 56px * 6); animation-delay: 4.6s; animation-duration: 8s;
    background: linear-gradient(180deg, transparent, ${theme.accent2}); box-shadow: 0 0 10px ${theme.accent2}; }
`;

const ScrollCue = styled.a`
  position: absolute;
  left: 50%;
  bottom: 28px;
  width: 24px;
  height: 38px;
  margin-left: -12px;
  border-radius: 14px;
  border: 1.5px solid ${theme.borderStrong};
  opacity: 0;
  transition: opacity 800ms 1.6s, border-color 200ms;

  html.is-ready & { opacity: 1; }
  &:hover { border-color: ${theme.accent}; }

  &::before {
    content: "";
    position: absolute;
    top: 7px;
    left: 50%;
    width: 3px;
    height: 7px;
    border-radius: 2px;
    background: ${theme.accent};
    animation: ${wheel} 1.8s ease-in-out infinite;
  }

  @media (max-height: 760px), (max-width: 980px) {
    display: none;
  }
`;

const Grid = styled.div`
  position: relative;
  display: grid;
  grid-template-columns: 1.1fr 0.9fr;
  align-items: center;
  gap: 48px;

  @media (max-width: 980px) {
    grid-template-columns: 1fr;
    gap: 64px;
  }
`;

const Text = styled.div`
  > * {
    animation: ${fadeUp} 900ms cubic-bezier(0.16, 1, 0.3, 1) both paused;
  }
  > *:nth-child(2) { animation: none; } /* title animates word by word */
  > *:nth-child(3) { animation-delay: 550ms; }
  > *:nth-child(4) { animation-delay: 700ms; }
  > *:nth-child(5) { animation-delay: 850ms; }
  > *:nth-child(6) { animation-delay: 1000ms; }

  html.is-ready & > * {
    animation-play-state: running;
  }
`;

const Badge = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 7px 14px 7px 12px;
  border-radius: 999px;
  border: 1px solid ${theme.border};
  background: rgba(15, 23, 42, 0.6);
  font-size: 13px;
  font-weight: 500;
  color: ${theme.muted};
  position: relative;
  overflow: hidden;

  &::after {
    content: "";
    position: absolute;
    inset: 0;
    width: 40%;
    background: linear-gradient(90deg, transparent, rgba(34, 211, 238, 0.25), transparent);
    transform: translateX(-150%);
    animation: ${sweepBadge} 4s 2s ease-in-out infinite;
  }

  i {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: ${theme.success};
    animation: ${pulse} 1.6s ease-out infinite;
  }
`;

const Title = styled.h1`
  margin-top: 24px;
  font-size: clamp(40px, 6vw, 68px);
  line-height: 1.05;
  font-weight: 800;
  letter-spacing: -0.035em;
`;

const Lead = styled.p`
  margin-top: 24px;
  max-width: 540px;
  font-size: 18px;
  color: ${theme.muted};

  strong {
    color: ${theme.text};
    font-weight: 600;
  }
`;

const Actions = styled.div`
  margin-top: 36px;
  display: flex;
  flex-wrap: wrap;
  gap: 14px;

  @media (max-width: 480px) {
    a { flex: 1 1 100%; }
  }
`;

const Stack = styled.div`
  margin-top: 44px;

  span {
    display: block;
    font-family: "JetBrains Mono", monospace;
    font-size: 11px;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: ${theme.subtle};
    margin-bottom: 14px;
  }
`;

const StackIcons = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
`;

const TechIcon = styled.div`
  width: 44px;
  height: 44px;
  border-radius: 12px;
  border: 1px solid ${theme.border};
  background: rgba(15, 23, 42, 0.6);
  display: grid;
  place-items: center;
  font-size: 20px;
  color: ${theme.muted};
  transition: color 200ms, border-color 200ms, box-shadow 200ms, background 200ms;
  opacity: 0;

  html.is-ready & {
    animation: ${popIn} 700ms cubic-bezier(0.34, 1.56, 0.64, 1) both,
      ${floatY} 3.2s ease-in-out infinite;
    animation-delay: calc(950ms + var(--i) * 70ms), calc(1800ms + var(--i) * 180ms);
  }

  &:hover {
    color: ${theme.accent};
    border-color: rgba(34, 211, 238, 0.5);
    background: rgba(34, 211, 238, 0.08);
    box-shadow: 0 0 24px -4px rgba(34, 211, 238, 0.6);
  }

  svg {
    transition: transform 400ms cubic-bezier(0.34, 1.56, 0.64, 1);
  }
  &:hover svg {
    transform: scale(1.25) rotate(-8deg);
  }
`;

const Socials = styled.div`
  display: flex;
  gap: 10px;
  margin-top: 28px;

  a {
    width: 42px;
    height: 42px;
    border-radius: 12px;
    border: 1px solid ${theme.border};
    display: grid;
    place-items: center;
    color: ${theme.muted};
    transform: translate3d(var(--mx, 0px), var(--my, 0px), 0);
    transition: color 150ms, border-color 150ms, box-shadow 200ms,
      transform 300ms cubic-bezier(0.16, 1, 0.3, 1);

    &:hover {
      color: ${theme.accent};
      border-color: ${theme.accent};
      box-shadow: 0 0 20px -4px ${theme.accent};
    }
  }
`;

/* ---------- visual ---------- */

const Visual = styled.div`
  position: relative;
  justify-self: center;
  width: min(440px, 100%);
  aspect-ratio: 4 / 5;
  perspective: 1200px;

  @media (max-width: 980px) {
    width: min(380px, 86%);
  }

  @media (max-width: 600px) {
    margin-bottom: 48px;
  }
`;

const Glow = styled.div`
  position: absolute;
  inset: 8% -6% -4% -6%;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(34, 211, 238, 0.35), rgba(129, 140, 248, 0.2) 45%, transparent 70%);
  filter: blur(30px);
  translate: calc(var(--hx, 0) * -30px) calc(var(--hy, 0) * -30px);
  animation: ${breathe} 6s ease-in-out infinite;
`;

const Photo = styled.div`
  position: relative;
  height: 100%;
  border-radius: 28px;
  padding: 1.5px;
  background: conic-gradient(
    from var(--angle),
    rgba(34, 211, 238, 0.9),
    rgba(129, 140, 248, 0.15) 25%,
    rgba(148, 163, 184, 0.1) 50%,
    rgba(129, 140, 248, 0.6) 75%,
    rgba(34, 211, 238, 0.9)
  );
  box-shadow: 0 40px 80px -30px rgba(0, 0, 0, 0.8);
  transform: rotateX(calc(var(--hy, 0) * -8deg)) rotateY(calc(var(--hx, 0) * 10deg));
  clip-path: inset(100% 0 0 0 round 28px);
  animation: ${spinAngle} 6s linear infinite;

  html.is-ready & {
    animation: ${photoIn} 1300ms 150ms cubic-bezier(0.76, 0, 0.24, 1) both,
      ${spinAngle} 6s linear infinite;
  }

  .frame {
    position: relative;
    height: 100%;
    border-radius: 27px;
    overflow: hidden;
  }

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: 50% 30%;
    filter: saturate(0.85) contrast(1.05);
  }

  html.is-ready & img {
    animation: ${kenBurns} 2200ms 150ms cubic-bezier(0.16, 1, 0.3, 1) both;
  }

  /* scanning light */
  .frame::before {
    content: "";
    position: absolute;
    inset: 0 0 auto 0;
    height: 30%;
    z-index: 1;
    background: linear-gradient(180deg, transparent, rgba(34, 211, 238, 0.12), transparent);
    animation: ${scan} 6s 2s ease-in-out infinite;
    transform: translateY(-100%);
    pointer-events: none;
  }

  &::after {
    content: "";
    position: absolute;
    inset: 1px;
    border-radius: 27px;
    background: linear-gradient(180deg, transparent 55%, rgba(6, 9, 18, 0.85));
  }
`;

const FloatCard = styled.div`
  ${glass};
  position: absolute;
  z-index: 2;
  background: rgba(10, 15, 28, 0.82);
  border-color: ${theme.borderStrong};
  box-shadow: 0 20px 50px -20px rgba(0, 0, 0, 0.8);
  opacity: 0;
  translate: calc(var(--hx, 0) * var(--depth, 30px)) calc(var(--hy, 0) * var(--depth, 30px));

  html.is-ready & {
    animation: ${cardIn} 900ms cubic-bezier(0.34, 1.56, 0.64, 1) both,
      ${floatY} var(--float, 5s) ease-in-out infinite;
    animation-delay: var(--in, 900ms), calc(var(--in, 900ms) + 900ms);
  }
`;

const CodeCard = styled(FloatCard)`
  left: -14%;
  bottom: 9%;
  padding: 14px 18px;
  font-family: "JetBrains Mono", monospace;
  font-size: 12.5px;
  line-height: 1.75;
  white-space: nowrap;
  --depth: 55px;
  --in: 1300ms;
  --float: 6s;

  .line {
    clip-path: inset(0 100% 0 0);
  }
  html.is-ready & .line {
    animation: ${type} 600ms steps(var(--n, 20)) both;
    animation-delay: calc(1900ms + var(--l) * 520ms);
  }
  .caret {
    display: inline-block;
    width: 7px;
    height: 14px;
    margin-left: 3px;
    vertical-align: -2px;
    background: ${theme.accent};
    animation: ${blink} 1s steps(1) infinite;
  }

  .bar {
    display: flex;
    gap: 6px;
    margin-bottom: 8px;
    i { width: 8px; height: 8px; border-radius: 50%; background: ${theme.subtle}; }
    i:nth-child(1) { background: #f87171; }
    i:nth-child(2) { background: #fbbf24; }
    i:nth-child(3) { background: ${theme.success}; }
  }
  .k { color: ${theme.accent2}; }
  .p { color: ${theme.text}; }
  .s { color: #fbbf24; }
  .c { color: ${theme.muted}; }

  @media (max-width: 600px) {
    left: -6%;
    bottom: -12%;
    font-size: 11px;
  }
`;

const StatCard = styled(FloatCard)`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 16px;

  .icon {
    width: 38px;
    height: 38px;
    border-radius: 10px;
    display: grid;
    place-items: center;
    background: rgba(34, 211, 238, 0.12);
    color: ${theme.accent};
    font-size: 18px;
  }
  strong { display: block; font-size: 18px; line-height: 1.1; }
  small { font-size: 12px; color: ${theme.muted}; }

  @media (max-width: 600px) {
    display: none;
  }
`;

const StatTop = styled(StatCard)`
  top: 8%;
  right: -12%;
  --depth: 40px;
  --in: 1000ms;
  --float: 4.5s;

  @media (max-width: 600px) {
    right: -4%;
  }
`;

const StatMid = styled(StatCard)`
  top: 40%;
  right: -16%;
  --depth: -35px;
  --in: 1150ms;
  --float: 5.5s;

  .icon {
    background: rgba(129, 140, 248, 0.14);
    color: ${theme.accent2};
  }

  @media (max-width: 600px) {
    right: -4%;
  }
`;

/** Smoothly follows the cursor over the hero and exposes it as CSS variables. */
const useHeroPointer = (ref: RefObject<HTMLElement | null>) => {
  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    const target = { x: 0, y: 0 };
    const cur = { x: 0, y: 0 };
    let raf = 0;
    const loop = () => {
      cur.x += (target.x - cur.x) * 0.08;
      cur.y += (target.y - cur.y) * 0.08;
      el.style.setProperty("--hx", cur.x.toFixed(4));
      el.style.setProperty("--hy", cur.y.toFixed(4));
      raf = requestAnimationFrame(loop);
    };
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      target.x = ((e.clientX - r.left) / r.width - 0.5) * 2;
      target.y = ((e.clientY - r.top) / r.height - 0.5) * 2;
      el.style.setProperty("--sx", `${e.clientX - r.left}px`);
      el.style.setProperty("--sy", `${e.clientY - r.top}px`);
    };
    const onLeave = () => {
      target.x = target.y = 0;
      el.style.setProperty("--sx", "-999px");
    };
    raf = requestAnimationFrame(loop);
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
    };
  }, [ref]);
};

/** Character count per code line, so the typing effect steps one char at a time. */
const CODE_CHARS = [17, 20, 18, 21, 2];
const line = (l: number) =>
  ({ ["--l" as string]: l, ["--n" as string]: CODE_CHARS[l] }) as CSSProperties;

const heroStack = [TECH.react, TECH.next, TECH.ts, TECH.node, TECH.nest, TECH.postgres, TECH.tailwind];

const Hero = () => {
  const ref = useRef<HTMLElement>(null);
  const ready = useIntroDone();
  useHeroPointer(ref);

  return (
  <Wrapper id="inicio" ref={ref}>
    <Beams aria-hidden>
      <i /><i /><i /><i />
    </Beams>
    <Container>
      <Grid>
        <Text>
          <Badge>
            <i /> Disponível para novos projetos
          </Badge>
          <Title>
            <SplitText active={ready} delay={250} stagger={60}>
              Sites e plataformas web que <GradientText>geram resultado</GradientText> para o seu negócio.
            </SplitText>
          </Title>
          <Lead>
            Sou <strong>Caio Lopes</strong>, desenvolvedor full-stack. Transformo ideias em sites,
            e-commerces e sistemas rápidos, modernos e prontos para escalar — do design ao deploy.
          </Lead>
          <Actions>
            <PrimaryButton href="#projetos" data-magnetic="0.35">
              Ver projetos <FiArrowRight />
            </PrimaryButton>
            <GhostButton
              href={whatsappWithText("Olá Caio! Vim pelo seu portfólio e gostaria de conversar sobre um projeto.")}
              target="_blank"
              rel="noreferrer"
              data-magnetic="0.35"
            >
              Vamos conversar <FiMessageCircle />
            </GhostButton>
          </Actions>
          <Stack>
            <span>Tecnologias que uso</span>
            <StackIcons>
              {heroStack.map(({ name, icon: Icon }, i) => (
                <TechIcon key={name} title={name} aria-label={name} style={{ ["--i" as string]: i }}>
                  <Icon />
                </TechIcon>
              ))}
            </StackIcons>
          </Stack>
          <Socials>
            <a href={LINKS.github} target="_blank" rel="noreferrer" aria-label="GitHub" data-magnetic="0.5">
              <FaGithub />
            </a>
            <a href={LINKS.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" data-magnetic="0.5">
              <FaLinkedinIn />
            </a>
            <a href={LINKS.whatsapp} target="_blank" rel="noreferrer" aria-label="WhatsApp" data-magnetic="0.5">
              <FaWhatsapp />
            </a>
          </Socials>
        </Text>

        <Visual>
          <Glow />
          <Photo>
            <div className="frame">
              <img src={Profile} alt="Foto de Caio Lopes" />
            </div>
          </Photo>

          <StatTop>
            <div className="icon"><FiZap /></div>
            <div>
              <strong><CountUp to={4} active={ready} delay={1100} />+ anos</strong>
              <small>de experiência</small>
            </div>
          </StatTop>

          <StatMid>
            <div className="icon"><FiLayers /></div>
            <div>
              <strong>Full-stack</strong>
              <small>front, back & mobile</small>
            </div>
          </StatMid>

          <CodeCard aria-hidden>
            <div className="bar"><i /><i /><i /></div>
            <div className="line" style={line(0)}><span className="k">const</span> <span className="p">projeto</span> = {"{"}</div>
            <div className="line" style={line(1)}>&nbsp;&nbsp;foco: <span className="s">"resultado"</span>,</div>
            <div className="line" style={line(2)}>&nbsp;&nbsp;código: <span className="s">"limpo"</span>,</div>
            <div className="line" style={line(3)}>&nbsp;&nbsp;entrega: <span className="s">"no prazo"</span></div>
            <div className="line" style={line(4)}>{"}"}<span className="c">;</span><i className="caret" /></div>
          </CodeCard>
        </Visual>
      </Grid>
    </Container>
    <ScrollCue href="#sobre" aria-label="Rolar para Sobre" />
  </Wrapper>
  );
};

export default Hero;
