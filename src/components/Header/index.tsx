import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { FiArrowUpRight, FiMenu, FiX } from "react-icons/fi";
import * as _ from "./style";
import Logo from "../../assets/logo.png";
import { whatsappWithText } from "../../data/content";

export const NAV_ITEMS = [
  { id: "inicio", label: "Início" },
  { id: "sobre", label: "Sobre" },
  { id: "servicos", label: "Serviços" },
  { id: "projetos", label: "Projetos" },
  { id: "processo", label: "Processo" },
  { id: "contato", label: "Contato" },
];

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("inicio");
  const [hidden, setHidden] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const indicatorRef = useRef<HTMLSpanElement>(null);
  const pillRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 12);
      // hide when scrolling down, reveal when scrolling up
      if (Math.abs(y - lastY) > 6) {
        setHidden(y > lastY && y > 300);
        lastY = y;
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight the nav item of the section currently in view.
  useEffect(() => {
    const sections = NAV_ITEMS.map((i) => document.getElementById(i.id)).filter(
      (el): el is HTMLElement => !!el
    );
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id));
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  // Slide the underline to the active link.
  useLayoutEffect(() => {
    const place = () => {
      const link = navRef.current?.querySelector<HTMLAnchorElement>(`a[href="#${active}"]`);
      const bar = indicatorRef.current;
      if (!link || !bar) return;
      const w = 18;
      bar.style.width = `${w}px`;
      bar.style.transform = `translateX(${link.offsetLeft + link.offsetWidth / 2 - w / 2}px)`;
    };
    place();
    window.addEventListener("resize", place);
    // fonts can shift link widths after first paint
    document.fonts?.ready.then(place);
    return () => window.removeEventListener("resize", place);
  }, [active]);

  const movePill = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const pill = pillRef.current;
    if (!pill) return;
    const a = e.currentTarget;
    pill.style.width = `${a.offsetWidth}px`;
    pill.style.transform = `translateX(${a.offsetLeft}px)`;
    pill.style.opacity = "1";
  };
  const hidePill = () => {
    if (pillRef.current) pillRef.current.style.opacity = "0";
  };

  const close = () => setOpen(false);

  return (
    <_.Header $scrolled={scrolled || open} $hidden={hidden && !open}>
      <_.Inner>
        <_.Brand href="#inicio" onClick={close} aria-label="Caio Lopes — início">
          <img src={Logo} alt="" />
        </_.Brand>

        <_.Nav aria-label="Navegação principal" ref={navRef} onMouseLeave={hidePill}>
          <span className="hover-pill" ref={pillRef} aria-hidden style={{ opacity: 0 }} />
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={active === item.id ? "active" : ""}
              onMouseEnter={movePill}
            >
              {item.label}
            </a>
          ))}
          <span className="indicator" ref={indicatorRef} aria-hidden />
        </_.Nav>

        <_.Cta
          href={whatsappWithText("Olá Caio! Vim pelo seu portfólio e quero um orçamento.")}
          target="_blank"
          rel="noreferrer"
          data-magnetic="0.25"
        >
          Solicitar orçamento <FiArrowUpRight />
        </_.Cta>

        <_.MenuButton
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-expanded={open}
        >
          {open ? <FiX /> : <FiMenu />}
        </_.MenuButton>
      </_.Inner>

      <_.MobileMenu $open={open}>
        {NAV_ITEMS.map((item) => (
          <a key={item.id} href={`#${item.id}`} onClick={close}>
            {item.label}
          </a>
        ))}
        <_.Cta
          href={whatsappWithText("Olá Caio! Vim pelo seu portfólio e quero um orçamento.")}
          target="_blank"
          rel="noreferrer"
          $mobile
          onClick={close}
        >
          Solicitar orçamento <FiArrowUpRight />
        </_.Cta>
      </_.MobileMenu>
    </_.Header>
  );
};

export default Header;
