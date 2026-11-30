import { useState, type FormEvent } from "react";
import styled, { keyframes } from "styled-components";
import { FiSend } from "react-icons/fi";
import { FaGithub, FaLinkedinIn, FaWhatsapp } from "react-icons/fa";
import { theme } from "../global/theme";
import { Container, Section, GradientText, glass, spinAngle, sweep } from "../global/styles";
import { LINKS, whatsappWithText } from "../data/content";
import { Eyebrow } from "../components/SectionHeading";
import Reveal from "../components/Reveal";
import SplitText from "../fx/SplitText";
import Scramble from "../fx/Scramble";

const orbit = keyframes`
  0%, 100% { transform: translate(0, 0) scale(1); }
  33%      { transform: translate(140px, -60px) scale(1.2); }
  66%      { transform: translate(60px, -160px) scale(0.9); }
`;

const fly = keyframes`
  0%   { transform: translate(0, 0); opacity: 1; }
  45%  { transform: translate(18px, -18px); opacity: 0; }
  55%  { transform: translate(-18px, 18px); opacity: 0; }
  100% { transform: translate(0, 0); opacity: 1; }
`;

const Panel = styled.div`
  ${glass};
  position: relative;
  overflow: hidden;

  /* animated gradient border */
  &::after {
    content: "";
    position: absolute;
    inset: 0;
    border-radius: inherit;
    padding: 1px;
    background: conic-gradient(
      from var(--angle),
      transparent 0 60%,
      rgba(34, 211, 238, 0.9) 75%,
      rgba(129, 140, 248, 0.9) 85%,
      transparent 95%
    );
    -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
    -webkit-mask-composite: xor;
    mask-composite: exclude;
    animation: ${spinAngle} 6s linear infinite;
    pointer-events: none;
  }
  padding: 48px;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 48px;

  &::before {
    content: "";
    position: absolute;
    width: 500px;
    height: 500px;
    left: -200px;
    bottom: -260px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(34, 211, 238, 0.18), transparent 65%);
    pointer-events: none;
    animation: ${orbit} 16s ease-in-out infinite;
  }

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
    padding: 32px 24px;
  }
  @media (max-width: 480px) {
    padding: 28px 18px;
  }
`;

const Intro = styled.div`
  position: relative;

  h2 {
    font-size: clamp(30px, 4vw, 42px);
    line-height: 1.15;
    font-weight: 700;
    letter-spacing: -0.02em;
  }

  > p {
    margin-top: 16px;
    color: ${theme.muted};
    font-size: 17px;
    opacity: 0;
    transform: translateY(14px);
    transition: opacity 800ms 500ms ease, transform 800ms 500ms cubic-bezier(0.16, 1, 0.3, 1);
  }
  .is-visible & > p {
    opacity: 1;
    transform: none;
  }
`;

const Channels = styled.div`
  margin-top: 32px;
  display: grid;
  gap: 12px;
`;

const Channel = styled.a`
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 14px 16px;
  border-radius: 14px;
  border: 1px solid ${theme.border};
  background: rgba(6, 9, 18, 0.5);
  opacity: 0;
  transform: translateX(-40px);
  transition: border-color 200ms, background 200ms, opacity 700ms ease,
    transform 800ms cubic-bezier(0.16, 1, 0.3, 1);
  transition-delay: calc(650ms + var(--d) * 120ms);

  .is-visible & {
    opacity: 1;
    transform: none;
  }

  &:hover {
    border-color: rgba(34, 211, 238, 0.4);
    background: rgba(34, 211, 238, 0.05);
    transform: translateX(8px);
    transition-delay: 0ms;
  }

  &:hover .icon {
    transform: rotate(-10deg) scale(1.12);
    background: ${theme.accent};
    color: #04121a;
  }

  .icon {
    width: 42px;
    height: 42px;
    border-radius: 12px;
    display: grid;
    place-items: center;
    font-size: 18px;
    color: ${theme.accent};
    background: rgba(34, 211, 238, 0.1);
    transition: transform 400ms cubic-bezier(0.34, 1.56, 0.64, 1), background 200ms, color 200ms;
  }

  small {
    display: block;
    font-size: 12px;
    color: ${theme.subtle};
  }

  span {
    font-size: 15px;
    font-weight: 600;
  }
`;

const Form = styled.form`
  position: relative;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 14px;
  align-content: start;

  label {
    display: grid;
    gap: 8px;
    font-size: 13px;
    font-weight: 500;
    color: ${theme.muted};
  }

  .full {
    grid-column: 1 / -1;
  }

  > * {
    opacity: 0;
    transform: translateX(40px);
    transition: opacity 700ms ease, transform 800ms cubic-bezier(0.16, 1, 0.3, 1);
  }
  ${[1, 2, 3, 4, 5, 6].map((n) => `> *:nth-child(${n}) { transition-delay: ${300 + n * 100}ms; }`).join("\n")}
  .is-visible & > * {
    opacity: 1;
    transform: none;
  }

  label:focus-within {
    color: ${theme.accent};
  }

  input,
  select,
  textarea {
    width: 100%;
    padding: 14px 16px;
    border-radius: 12px;
    border: 1px solid ${theme.border};
    background: rgba(6, 9, 18, 0.6);
    color: ${theme.text};
    font: inherit;
    font-size: 15px;
    outline: none;
    transition: border-color 200ms, box-shadow 300ms, transform 300ms;

    &::placeholder {
      color: ${theme.subtle};
    }

    &:focus {
      border-color: ${theme.accent};
      box-shadow: 0 0 0 3px rgba(34, 211, 238, 0.15), 0 0 30px -8px rgba(34, 211, 238, 0.6);
      transform: translateY(-1px);
    }
  }

  select option {
    background: ${theme.surfaceSolid};
  }

  textarea {
    min-height: 130px;
    resize: vertical;
  }

  @media (max-width: 480px) {
    grid-template-columns: 1fr;
  }
`;

const Submit = styled.button`
  grid-column: 1 / -1;
  height: 54px;
  border-radius: 12px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  font-weight: 700;
  font-size: 15px;
  color: #04121a;
  background: ${theme.gradient};
  box-shadow: 0 10px 30px -10px rgba(34, 211, 238, 0.6);
  position: relative;
  overflow: hidden;
  isolation: isolate;
  transition: box-shadow 180ms;

  &::before {
    content: "";
    position: absolute;
    top: 0;
    bottom: 0;
    left: 0;
    width: 30%;
    z-index: -1;
    background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.45), transparent);
    transform: translateX(-120%) skewX(-20deg);
    animation: ${sweep} 3.2s 1s ease-in-out infinite;
  }

  .is-visible & {
    transition: opacity 700ms ease, transform 300ms cubic-bezier(0.16, 1, 0.3, 1), box-shadow 180ms;
    transition-delay: 0ms, 0ms, 0ms;
    transform: translate3d(var(--mx, 0px), calc(var(--my, 0px) + var(--lift, 0px)), 0);
  }

  &:hover {
    --lift: -2px;
    box-shadow: 0 16px 40px -10px rgba(34, 211, 238, 0.75);
  }

  &:hover svg {
    animation: ${fly} 700ms ease;
  }

  &:active {
    --lift: 1px;
  }
`;

const Note = styled.p`
  grid-column: 1 / -1;
  text-align: center;
  font-size: 12.5px;
  color: ${theme.subtle};
`;

const PROJECT_TYPES = [
  "Site institucional / Landing page",
  "Plataforma web / SaaS",
  "E-commerce",
  "Integração / Zendesk App",
  "Design System",
  "Outro",
];

const Contact = () => {
  const [form, setForm] = useState({ name: "", company: "", type: PROJECT_TYPES[0], message: "" });

  const update =
    (field: keyof typeof form) =>
    (e: { target: { value: string } }) =>
      setForm((f) => ({ ...f, [field]: e.target.value }));

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const text = [
      `Olá Caio! Me chamo ${form.name.trim()}${form.company.trim() ? `, da ${form.company.trim()}` : ""}.`,
      `Tenho interesse em: ${form.type}.`,
      "",
      form.message.trim(),
    ].join("\n");
    window.open(whatsappWithText(text), "_blank", "noopener");
  };

  return (
    <Section id="contato">
      <Container>
        <Reveal variant="scale" duration={1000}>
          <Panel>
            <Intro>
              <Eyebrow>
                <Scramble text="Vamos trabalhar juntos" />
              </Eyebrow>
              <h2>
                <SplitText delay={150}>
                  Tem um projeto em mente? <GradientText>Vamos tirá-lo do papel.</GradientText>
                </SplitText>
              </h2>
              <p>
                Conte um pouco sobre sua ideia e eu retorno com uma proposta. Respondo
                normalmente no mesmo dia.
              </p>

              <Channels>
                <Channel href={LINKS.whatsapp} target="_blank" rel="noreferrer" style={{ ["--d" as string]: 0 }}>
                  <div className="icon"><FaWhatsapp /></div>
                  <div>
                    <small>WhatsApp</small>
                    <span>+55 (11) 96619-7683</span>
                  </div>
                </Channel>
                <Channel href={LINKS.linkedin} target="_blank" rel="noreferrer" style={{ ["--d" as string]: 1 }}>
                  <div className="icon"><FaLinkedinIn /></div>
                  <div>
                    <small>LinkedIn</small>
                    <span>in/caio-lopes-programador</span>
                  </div>
                </Channel>
                <Channel href={LINKS.github} target="_blank" rel="noreferrer" style={{ ["--d" as string]: 2 }}>
                  <div className="icon"><FaGithub /></div>
                  <div>
                    <small>GitHub</small>
                    <span>github.com/caamag</span>
                  </div>
                </Channel>
              </Channels>
            </Intro>

            <Form onSubmit={onSubmit}>
              <label>
                Seu nome
                <input required value={form.name} onChange={update("name")} placeholder="Como posso te chamar?" />
              </label>
              <label>
                Empresa
                <input value={form.company} onChange={update("company")} placeholder="Opcional" />
              </label>
              <label className="full">
                Tipo de projeto
                <select value={form.type} onChange={update("type")}>
                  {PROJECT_TYPES.map((t) => (
                    <option key={t}>{t}</option>
                  ))}
                </select>
              </label>
              <label className="full">
                Sobre o projeto
                <textarea
                  required
                  value={form.message}
                  onChange={update("message")}
                  placeholder="Descreva sua ideia, objetivos e prazo desejado..."
                />
              </label>
              <Submit type="submit" data-magnetic="0.15">
                Enviar mensagem <FiSend />
              </Submit>
              <Note>Sua mensagem será aberta no WhatsApp, pronta para enviar.</Note>
            </Form>
          </Panel>
        </Reveal>
      </Container>
    </Section>
  );
};

export default Contact;
