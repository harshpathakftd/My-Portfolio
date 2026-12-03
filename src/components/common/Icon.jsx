import PropTypes from "prop-types";

/**
 * Material Symbols icon wrapper
 */
const Icon = ({ name, filled = false, classes = "" }) => (
  <span
    className={"material-symbols-rounded " + classes}
    style={filled ? { fontVariationSettings: '"FILL" 1, "wght" 400' } : undefined}
    aria-hidden="true"
  >
    {name}
  </span>
);

/**
 * Solid paper-plane icon (inline SVG, inherits currentColor)
 */
export const PaperPlaneIcon = ({ classes = "w-5 h-5" }) => (
  <svg
    className={classes}
    viewBox="0 0 512 512"
    fill="currentColor"
    aria-hidden="true"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M498.1 5.6c10.1 7 15.4 19.1 13.5 31.2l-64 416c-1.5 9.7-7.4 18.2-16 23s-18.9 5.4-28 1.6L284 427.7l-68.5 74.1c-8.9 9.7-22.9 12.9-35.2 8.1S160 493.2 160 480V396.4c0-4 1.5-7.8 4.2-10.7L331.8 202.8c5.8-6.3 5.6-16-.4-22s-15.7-6.4-22-.7L106 360.8 17.7 316.6C7.1 311.3 .3 300.7 0 288.9s5.9-22.8 16.1-28.7l448-256c10.7-6.1 23.9-5.5 34 1.4z" />
  </svg>
);

PaperPlaneIcon.propTypes = {
  classes: PropTypes.string,
};

/**
 * Outline award medal (circle badge with ribbon tails)
 */
export const MedalIcon = ({ classes = "w-8 h-8" }) => (
  <svg
    className={classes}
    viewBox="0 0 32 32"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    xmlns="http://www.w3.org/2000/svg"
  >
    <circle cx="16" cy="12" r="8.5" />
    <circle cx="16" cy="12" r="4.2" />
    <path d="M10.8 19.2 8 29l5.6-2.6L16 30l2.4-3.6L24 29l-2.8-9.8" />
  </svg>
);

MedalIcon.propTypes = {
  classes: PropTypes.string,
};

/**
 * Outline "</>" code icon with slash
 */
export const CodeSlashIcon = ({ classes = "w-8 h-8" }) => (
  <svg
    className={classes}
    viewBox="0 0 32 32"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M9.5 9 2.5 16l7 7" />
    <path d="M22.5 9l7 7-7 7" />
    <path d="M18.5 6 13.5 26" />
  </svg>
);

CodeSlashIcon.propTypes = {
  classes: PropTypes.string,
};

/**
 * Bullseye target with dart (outline)
 */
export const TargetIcon = ({ classes = "w-8 h-8" }) => (
  <svg
    className={classes}
    viewBox="0 0 32 32"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.4"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M26 16.5A10.5 10.5 0 1 1 15.5 6" />
    <path d="M21 16.5A5.5 5.5 0 1 1 15.5 11" />
    <path d="M16 16 28 4" />
    <path d="M22 4h6v6" />
  </svg>
);

TargetIcon.propTypes = {
  classes: PropTypes.string,
};

/**
 * Outline paper-plane (send) icon
 */
export const SendOutlineIcon = ({ classes = "w-5 h-5" }) => (
  <svg
    className={classes}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M21.5 2.5 10.5 13.5" />
    <path d="M21.5 2.5 14.5 21.5l-4-8-8-4 19-7Z" />
  </svg>
);

SendOutlineIcon.propTypes = {
  classes: PropTypes.string,
};

/**
 * Outline envelope (mail) icon
 */
export const MailOutlineIcon = ({ classes = "w-5 h-5" }) => (
  <svg
    className={classes}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    xmlns="http://www.w3.org/2000/svg"
  >
    <rect x="2.5" y="4.5" width="19" height="15" rx="1.5" />
    <path d="m3 6 9 7 9-7" />
  </svg>
);

MailOutlineIcon.propTypes = {
  classes: PropTypes.string,
};

Icon.propTypes = {
  name: PropTypes.string.isRequired,
  filled: PropTypes.bool,
  classes: PropTypes.string,
};

export default Icon;
