import PropTypes from "prop-types";

/**
 * "H. Harsh Pathak" brand mark used in header & footer
 */
const Logo = ({ classes = "" }) => (
  <a
    href="#home"
    className={"inline-flex items-center gap-2 transition-transform duration-300 hover:scale-105 " + classes}
    aria-label="Harsh Pathak - Home"
  >
    <span className="text-[34px] font-extrabold leading-none tracking-tighter text-slate-950">H.</span>
    <span className="text-[17px] font-bold text-slate-950">Harsh Pathak</span>
  </a>
);

Logo.propTypes = {
  classes: PropTypes.string,
};

export default Logo;
