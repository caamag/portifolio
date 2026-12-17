import styled, { keyframes } from "styled-components";
import { FiArrowUp } from "react-icons/fi";
import { FaGithub, FaLinkedinIn, FaWhatsapp } from "react-icons/fa";
import { theme } from "../../global/theme";
import { Container } from "../../global/styles";
import { LINKS } from "../../data/content";
import { NAV_IDS } from "../Header";
import { useLang } from "../../i18n/context";
import Logo from "../../assets/logo.png";
import Reveal from "../Reveal";

const bounce = keyframes`
  0%, 100% { transform: translateY(0); }
  50%      { transform: translateY(-4px); }
`;

const Wrapper = styled.footer`
  position: relative;
  padding: 36px 0;

  /* gradient line that draws itself */
  &::before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 1px;
    background: linear-gradient(90deg, transparent, ${theme.accent}, ${theme.accent2}, transparent);
    opacity: 0.5;
  }
`;

const Row = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  flex-wrap: wrap;
`;

const Brand = styled.a`
  display: flex;
  align-items: center;
  gap: 10px;
  font-weight: 700;

  img {
    width: 30px;
    height: 30px;
    transition: transform 700ms cubic-bezier(0.34, 1.56, 0.64, 1);
  }
  &:hover img {
    transform: rotate(360deg);
  }
`;

const Nav = styled.nav`
  display: flex;
  flex-wrap: wrap;
  gap: 6px 22px;

  a {
    position: relative;
    font-size: 14px;
    color: ${theme.muted};
    transition: color 150ms;

    &::after {
      content: "";
      position: absolute;
      left: 0;
      right: 0;
      bottom: -2px;
      height: 1px;
      background: ${theme.accent};
      transform: scaleX(0);
      transform-origin: right;
      transition: transform 300ms cubic-bezier(0.16, 1, 0.3, 1);
    }
    &:hover {
      color: ${theme.text};
    }
    &:hover::after {
      transform: scaleX(1);
      transform-origin: left;
    }
  }
`;

const Socials = styled.div`
  display: flex;
  gap: 10px;
`;

const IconLink = styled.a`
  width: 40px;
  height: 40px;
  border-radius: 50%;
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

  &.top:hover svg {
    animation: ${bounce} 600ms ease infinite;
  }
`;

const Copy = styled.p`
  margin-top: 28px;
  font-size: 13px;
  color: ${theme.subtle};
`;

const Footer = () => {
  const { t } = useLang();
  return (
  <Wrapper>
    <Container>
      <Reveal duration={700}>
      <Row>
        <Brand href="#inicio">
          <img src={Logo} alt="" />
          Caio Lopes
        </Brand>
        <Nav aria-label={t.nav.footer}>
          {NAV_IDS.map((id) => (
            <a key={id} href={`#${id}`}>
              {t.nav[id]}
            </a>
          ))}
        </Nav>
        <Socials>
          <IconLink href={LINKS.github} target="_blank" rel="noreferrer" aria-label="GitHub" data-magnetic="0.4">
            <FaGithub />
          </IconLink>
          <IconLink href={LINKS.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" data-magnetic="0.4">
            <FaLinkedinIn />
          </IconLink>
          <IconLink href={LINKS.whatsapp} target="_blank" rel="noreferrer" aria-label="WhatsApp" data-magnetic="0.4">
            <FaWhatsapp />
          </IconLink>
          <IconLink href="#inicio" aria-label={t.nav.backToTop} className="top" data-magnetic="0.4">
            <FiArrowUp />
          </IconLink>
        </Socials>
      </Row>
      <Copy>© {new Date().getFullYear()} Caio Lopes. {t.footer.rights}</Copy>
      </Reveal>
    </Container>
  </Wrapper>
  );
};

export default Footer;
