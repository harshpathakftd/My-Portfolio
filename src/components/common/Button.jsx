import PropTypes from "prop-types";
import Icon from "./Icon";

const VARIANTS = {
  primary: "btn-primary",
  outline: "btn-outline",
  light: "btn-light",
  ghostLight: "btn-ghost-light",
};

/**
 * Reusable button. Renders <a> when `href` is provided, otherwise <button>.
 */
const Button = ({
  label,
  href,
  target,
  icon,
  iconPosition = "right",
  leadingIcon,
  variant = "primary",
  classes = "",
  download,
  onClick,
  type = "button",
}) => {
  const className = `btn ${VARIANTS[variant]} ${classes}`;
  // `icon` can be a Material Symbol name (string) or a custom node (e.g. SVG)
  const iconEl = typeof icon === "string" ? <Icon name={icon} /> : icon;
  const content = (
    <>
      {leadingIcon && <Icon name={leadingIcon} />}
      {icon && iconPosition === "left" && iconEl}
      {label}
      {icon && iconPosition === "right" && iconEl}
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        target={target}
        rel={target === "_blank" ? "noopener noreferrer" : undefined}
        className={className}
        onClick={onClick}
        {...(download != null ? { download: typeof download === "string" ? download : true } : {})}
      >
        {content}
      </a>
    );
  }

  return (
    <button type={type} className={className} onClick={onClick}>
      {content}
    </button>
  );
};

Button.propTypes = {
  label: PropTypes.string.isRequired,
  href: PropTypes.string,
  target: PropTypes.string,
  icon: PropTypes.oneOfType([PropTypes.string, PropTypes.node]),
  iconPosition: PropTypes.oneOf(["left", "right"]),
  leadingIcon: PropTypes.string,
  variant: PropTypes.oneOf(Object.keys(VARIANTS)),
  classes: PropTypes.string,
  download: PropTypes.oneOfType([PropTypes.bool, PropTypes.string]),
  onClick: PropTypes.func,
  type: PropTypes.string,
};

export default Button;
