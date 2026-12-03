import { useState, useEffect } from "react";
import Navbar from "./Navbar";
import Logo from "./common/Logo";
import Button from "./common/Button";
import Icon, { PaperPlaneIcon } from "./common/Icon";
import useActiveSection from "../hooks/useActiveSection";
import { navItems } from "../data/site";

const sectionIds = navItems.map((item) => item.id);

const Header = () => {
  const [navOpen, setNavOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const activeId = useActiveSection(sectionIds);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 w-full h-[72px] flex items-center z-40 bg-white/95 backdrop-blur-xl border-b border-slate-200 transition-shadow duration-300 ${
        scrolled
          ? "shadow-[0_6px_24px_rgba(15,23,42,0.08)]"
          : "shadow-[0_4px_16px_rgba(15,23,42,0.04)]"
      }`}
    >
      <div className="container flex justify-between items-center md:grid md:grid-cols-[1fr,auto,1fr]">
        <Logo />

        <div className="relative md:justify-self-center">
          <button
            className="menu-btn md:hidden"
            onClick={() => setNavOpen((prev) => !prev)}
            aria-expanded={navOpen}
            aria-label={navOpen ? "Close menu" : "Open menu"}
          >
            <Icon name={navOpen ? "close" : "menu"} />
          </button>

          <Navbar navOpen={navOpen} activeId={activeId} onNavigate={() => setNavOpen(false)} />
        </div>

        <Button
          href="#contact"
          label="Contact Me"
          icon={<PaperPlaneIcon classes="w-[18px] h-[18px]" />}
          iconPosition="left"
          classes="btn-pill !gap-2.5 !shadow-none max-md:hidden md:justify-self-end"
        />
      </div>
    </header>
  );
};

export default Header;
