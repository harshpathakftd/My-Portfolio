import PropTypes from "prop-types";

/**
 * Section title with the blue accent underline. Optional right-side `action`.
 */
const SectionHeading = ({ title, action, children, classes = "" }) => (
  <div className={"flex flex-wrap items-end justify-between gap-4 mb-6 " + classes}>
    <div>
      <h2 className="headline-2">{title}</h2>
      <span className="block w-10 h-1 mt-2 rounded-full bg-blue-600" />
    </div>
    {action}
    {children}
  </div>
);

SectionHeading.propTypes = {
  title: PropTypes.string.isRequired,
  action: PropTypes.node,
  children: PropTypes.node,
  classes: PropTypes.string,
};

export default SectionHeading;
