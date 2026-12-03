import PropTypes from "prop-types";
import Logo from "./common/Logo";
import Icon from "./common/Icon";
import Reveal from "./common/Reveal";
import SocialLinks from "./common/SocialLinks";
import { navItems, COPYRIGHT_YEAR } from "../data/site";

const FooterHeading = ({ children }) => (
  <h3 className="text-sm font-extrabold uppercase tracking-wider text-slate-900 mb-4">{children}</h3>
);

FooterHeading.propTypes = {
  children: PropTypes.node.isRequired,
};

const Footer = () => (
  <footer className="mt-14 lg:mt-20 border-t border-blue-100 bg-gradient-to-b from-white to-blue-50/60">
    <div className="container pt-12 pb-6">
      <Reveal classes="grid gap-10 md:grid-cols-[1.4fr,1fr,1fr] md:gap-12">
        <div>
          <Logo />
          <p className="mt-4 text-[15px] leading-relaxed text-slate-700 max-w-[38ch]">
            DevOps Engineer &amp; Full Stack Developer building scalable infrastructure, CI/CD and
            cloud automation.
          </p>
        </div>

        <nav aria-label="Footer">
          <FooterHeading>Quick Links</FooterHeading>
          <ul className="grid grid-cols-2 gap-x-6 gap-y-3 max-w-[260px]">
            {navItems.map(({ label, id }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  className="text-[15px] font-medium text-slate-700 hover:text-blue-600 transition-colors"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <FooterHeading>Connect</FooterHeading>
          <SocialLinks tileClasses="!w-11 !h-11" />
        </div>
      </Reveal>

      <div className="mt-10 pt-5 border-t border-blue-100 flex flex-col-reverse gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-slate-600">
          &copy; {COPYRIGHT_YEAR} <span className="font-bold text-slate-900">Harsh Pathak</span>. All rights
          reserved.
        </p>

        <a
          href="#home"
          aria-label="Back to top"
          className="round-btn !w-10 !h-10 self-start sm:self-auto"
        >
          <Icon name="arrow_upward" classes="text-xl" />
        </a>
      </div>
    </div>
  </footer>
);

export default Footer;
