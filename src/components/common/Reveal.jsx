import PropTypes from "prop-types";
import useInView from "../../hooks/useInView";

/**
 * Wrapper that fades & slides its children in once they scroll into view.
 * `delay` (ms) lets siblings animate one after another.
 */
const Reveal = ({ children, delay = 0, classes = "" }) => {
  const [ref, inView] = useInView();

  return (
    <div
      ref={ref}
      className={`reveal-fade ${inView ? "is-visible" : ""} ${classes}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};

Reveal.propTypes = {
  children: PropTypes.node.isRequired,
  delay: PropTypes.number,
  classes: PropTypes.string,
};

export default Reveal;
