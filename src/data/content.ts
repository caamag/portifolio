import type { IconType } from "react-icons";

// Images
import Kanban from "../assets/Kanban-logo.png";
import Message from "../assets/conciex-messaging.png";
import Lumio from "../assets/logo-lumio.png";
import KliqLogo from "../assets/kliq-logo.svg";

// Tech icons
import { FaHtml5, FaCss3Alt, FaNodeJs, FaGitAlt } from "react-icons/fa";
import { IoLogoJavascript } from "react-icons/io5";
import {
  SiZendesk,
  SiTypescript,
  SiNestjs,
  SiStorybook,
  SiFirebase,
  SiExpo,
  SiStyledcomponents,
  SiNextdotjs,
} from "react-icons/si";
import { RiReactjsFill, RiTailwindCssFill } from "react-icons/ri";
import { BiLogoPostgresql } from "react-icons/bi";

// UI icons
import {
  FiMonitor,
  FiLayers,
  FiShoppingBag,
  FiLink,
  FiGrid,
  FiTrendingUp,
  FiSearch,
  FiClipboard,
  FiPenTool,
  FiCode,
  FiCheckCircle,
  FiSend,
} from "react-icons/fi";

export const LINKS = {
  github: "https://github.com/caamag",
  linkedin: "https://www.linkedin.com/in/caio-lopes-programador/",
  whatsapp: "https://wa.me/5511966197683",
};

export const whatsappWithText = (text: string) =>
  `${LINKS.whatsapp}?text=${encodeURIComponent(text)}`;

export type Tech = { name: string; icon: IconType };

export const TECH = {
  html: { name: "HTML", icon: FaHtml5 },
  css: { name: "CSS", icon: FaCss3Alt },
  js: { name: "JavaScript", icon: IoLogoJavascript },
  ts: { name: "TypeScript", icon: SiTypescript },
  react: { name: "React", icon: RiReactjsFill },
  native: { name: "React Native", icon: SiExpo },
  next: { name: "Next.js", icon: SiNextdotjs },
  node: { name: "Node.js", icon: FaNodeJs },
  nest: { name: "NestJS", icon: SiNestjs },
  postgres: { name: "PostgreSQL", icon: BiLogoPostgresql },
  firebase: { name: "Firebase", icon: SiFirebase },
  tailwind: { name: "Tailwind", icon: RiTailwindCssFill },
  styled: { name: "Styled Components", icon: SiStyledcomponents },
  storybook: { name: "Storybook", icon: SiStorybook },
  zendesk: { name: "Zendesk", icon: SiZendesk },
  git: { name: "Git", icon: FaGitAlt },
} satisfies Record<string, Tech>;

// Text for the lists below lives in i18n/translations.ts, in the same order.

export const STACK_GROUPS: Tech[][] = [
  [TECH.react, TECH.next, TECH.ts, TECH.js, TECH.tailwind, TECH.styled],
  [TECH.node, TECH.nest, TECH.postgres, TECH.firebase],
  [TECH.native, TECH.zendesk, TECH.storybook, TECH.git],
];

export const SERVICE_ICONS: IconType[] = [FiMonitor, FiLayers, FiShoppingBag, FiLink, FiGrid, FiTrendingUp];

export type Project = {
  href: string;
  logo?: string;
  logoHeight?: number;
  invertLogo?: boolean;
  glow: string;
  tech: Tech[];
};

export const PROJECTS: Project[] = [
  {
    href: "https://www.kliq.website/",
    logo: KliqLogo,
    logoHeight: 40,
    glow: "rgba(135, 197, 58, 0.4)",
    tech: [TECH.react, TECH.ts, TECH.tailwind],
  },
  {
    href: "https://conciex.com/produtos/conciex-messaging",
    logo: Message,
    logoHeight: 26,
    glow: "rgba(113, 126, 251, 0.35)",
    tech: [TECH.react, TECH.ts, TECH.zendesk],
  },
  {
    href: "https://conciex.com/produtos/conciex-kanban",
    logo: Kanban,
    logoHeight: 24,
    glow: "rgba(102, 114, 250, 0.35)",
    tech: [TECH.react, TECH.ts, TECH.zendesk, TECH.tailwind],
  },
  {
    href: "https://lumio-ui-website.vercel.app/",
    logo: Lumio,
    logoHeight: 44,
    invertLogo: true,
    glow: "rgba(34, 211, 238, 0.28)",
    tech: [TECH.react, TECH.ts, TECH.css, TECH.storybook],
  },
  {
    href: "https://caio-magalhaes.vercel.app/",
    glow: "rgba(79, 70, 229, 0.38)",
    tech: [TECH.html, TECH.css, TECH.js],
  },
];

export const PROCESS_ICONS: IconType[] = [FiSearch, FiClipboard, FiPenTool, FiCode, FiCheckCircle, FiSend];
