import styled, { css, keyframes } from "styled-components";

const slideDown = keyframes`
  from { transform: translateY(-100%); opacity: 0; }
  to   { transform: none; opacity: 1; }
`;

const itemIn = keyframes`
  from { opacity: 0; transform: translateX(-24px); }
  to   { opacity: 1; transform: none; }
`;
import { theme } from "../../global/theme";

export const Header = styled.header<{ $scrolled: boolean; $hidden: boolean }>`
  position: fixed;
  inset: 0 0 auto 0;
  z-index: 50;
  transition: background 250ms ease, border-color 250ms ease,
    transform 450ms cubic-bezier(0.16, 1, 0.3, 1);
  border-bottom: 1px solid transparent;
  transform: translateY(${(p) => (p.$hidden ? "-110%" : "0")});
  opacity: 0;

  html.is-ready & {
    opacity: 1;
    animation: ${slideDown} 900ms cubic-bezier(0.16, 1, 0.3, 1) backwards;
  }

  ${(p) =>
    p.$scrolled &&
    css`
      background: rgba(6, 9, 18, 0.78);
      backdrop-filter: blur(14px);
      -webkit-backdrop-filter: blur(14px);
      border-bottom-color: ${theme.border};
    `}
`;

export const Inner = styled.div`
  max-width: ${theme.maxWidth};
  margin: 0 auto;
  height: 76px;
  padding: 0 24px;
  display: flex;
  align-items: center;
  gap: 32px;

  @media (max-width: 600px) {
    padding: 0 16px;
    height: 68px;
  }
`;

export const Brand = styled.a`
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 18px;
  font-weight: 500;
  margin-right: auto;

  img {
    width: 36px;
    height: 36px;
    transition: transform 700ms cubic-bezier(0.34, 1.56, 0.64, 1), filter 300ms;
  }

  &:hover img {
    transform: rotate(360deg) scale(1.1);
    filter: drop-shadow(0 0 10px rgba(34, 211, 238, 0.7));
  }

  strong {
    font-weight: 700;
  }
`;

export const Nav = styled.nav`
  position: relative;
  display: flex;
  gap: 4px;

  /* sliding indicator that follows the active section */
  .indicator {
    position: absolute;
    bottom: -2px;
    left: 0;
    height: 2px;
    border-radius: 2px;
    background: ${theme.gradient};
    box-shadow: 0 0 12px ${theme.accent};
    transition: transform 500ms cubic-bezier(0.16, 1, 0.3, 1), width 500ms cubic-bezier(0.16, 1, 0.3, 1);
    pointer-events: none;
  }

  /* hover pill */
  .hover-pill {
    position: absolute;
    top: 0;
    left: 0;
    height: 100%;
    border-radius: 10px;
    background: rgba(148, 163, 184, 0.08);
    transition: transform 300ms cubic-bezier(0.16, 1, 0.3, 1), width 300ms cubic-bezier(0.16, 1, 0.3, 1),
      opacity 200ms;
    pointer-events: none;
  }

  a {
    position: relative;
    padding: 8px 14px;
    font-size: 14px;
    font-weight: 500;
    color: ${theme.muted};
    border-radius: 10px;
    transition: color 150ms ease, background 150ms ease;

    &:hover {
      color: ${theme.text};
    }

    &.active {
      color: ${theme.accent};
    }
  }

  @media (max-width: 980px) {
    display: none;
  }
`;

export const Cta = styled.a<{ $mobile?: boolean }>`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 42px;
  padding: 0 18px;
  border-radius: 10px;
  font-size: 14px;
  font-weight: 600;
  border: 1px solid rgba(34, 211, 238, 0.45);
  color: ${theme.accent};
  background: rgba(34, 211, 238, 0.06);
  position: relative;
  overflow: hidden;
  isolation: isolate;
  transform: translate3d(var(--mx, 0px), var(--my, 0px), 0);
  transition: color 300ms ease, box-shadow 300ms ease, transform 300ms cubic-bezier(0.16, 1, 0.3, 1);

  /* fill wipes up from the bottom */
  &::before {
    content: "";
    position: absolute;
    inset: 0;
    z-index: -1;
    background: ${theme.accent};
    transform: translateY(101%);
    transition: transform 350ms cubic-bezier(0.16, 1, 0.3, 1);
  }

  svg {
    transition: transform 300ms ease;
  }

  &:hover {
    color: #04121a;
    box-shadow: 0 0 24px -4px ${theme.accent};
  }
  &:hover::before {
    transform: none;
  }
  &:hover svg {
    transform: translate(2px, -2px) rotate(45deg);
  }

  ${(p) =>
    p.$mobile
      ? css`
          margin-top: 16px;
          justify-content: center;
          height: 50px;
        `
      : css`
          @media (max-width: 980px) {
            display: none;
          }
        `}
`;

export const MenuButton = styled.button`
  display: none;
  width: 42px;
  height: 42px;
  border-radius: 10px;
  border: 1px solid ${theme.border};
  align-items: center;
  justify-content: center;
  font-size: 20px;

  @media (max-width: 980px) {
    display: inline-flex;
  }
`;

export const MobileMenu = styled.nav<{ $open: boolean }>`
  display: none;

  @media (max-width: 980px) {
    display: flex;
    flex-direction: column;
    position: fixed;
    top: 68px;
    left: 0;
    right: 0;
    height: calc(100dvh - 68px);
    padding: 24px 16px;
    background: ${theme.bg};
    opacity: ${(p) => (p.$open ? 1 : 0)};
    visibility: ${(p) => (p.$open ? "visible" : "hidden")};
    transform: translateY(${(p) => (p.$open ? "0" : "-8px")});
    transition: opacity 200ms ease, transform 200ms ease, visibility 200ms;

    > a:not(:last-child) {
      padding: 16px 4px;
      font-size: 20px;
      font-weight: 600;
      border-bottom: 1px solid ${theme.border};
    }

    > a {
      opacity: 0;
    }

    ${(p) =>
      p.$open &&
      css`
        > a {
          animation: ${itemIn} 500ms cubic-bezier(0.16, 1, 0.3, 1) both;
        }
        ${[1, 2, 3, 4, 5, 6, 7].map(
          (n) => css`
            > a:nth-child(${n}) {
              animation-delay: ${n * 50}ms;
            }
          `
        )}
      `}
  }
`;

/* PT | EN segmented toggle with a sliding thumb */
export const LangSwitch = styled.div`
  position: relative;
  display: inline-grid;
  grid-template-columns: 1fr 1fr;
  height: 34px;
  padding: 3px;
  border-radius: 999px;
  border: 1px solid ${theme.border};
  background: rgba(15, 23, 42, 0.55);
  flex-shrink: 0;

  .thumb {
    position: absolute;
    top: 3px;
    left: 3px;
    width: calc(50% - 3px);
    height: calc(100% - 6px);
    border-radius: 999px;
    background: rgba(34, 211, 238, 0.14);
    border: 1px solid rgba(34, 211, 238, 0.45);
    box-shadow: 0 0 14px -4px ${theme.accent};
    transition: transform 400ms cubic-bezier(0.16, 1, 0.3, 1);
    pointer-events: none;
  }

  button {
    position: relative;
    min-width: 36px;
    padding: 0 8px;
    border-radius: 999px;
    font-size: 12px;
    font-weight: 700;
    letter-spacing: 0.06em;
    color: ${theme.subtle};
    transition: color 200ms ease;

    &:hover {
      color: ${theme.text};
    }

    &.on {
      color: ${theme.accent};
    }

    &:focus-visible {
      outline: 2px solid ${theme.accent};
      outline-offset: 2px;
    }
  }

  @media (max-width: 980px) {
    margin-right: -20px; /* sits close to the menu button (Inner gap is 32px) */
  }
`;
