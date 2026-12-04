import PropTypes from "prop-types";
import Icon from "./Icon";

/**
 * Small icon + heading used to title sections inside modals and cards
 */
const SectionTitle = ({ icon, children }) => (
  <h4 className="flex items-center gap-2.5 text-lg font-extrabold text-slate-900 mb-4">
    <span className="w-8 h-8 grid place-items-center rounded-lg bg-blue-50 text-blue-600">
      <Icon name={icon} classes="text-xl" />
    </span>
    {children}
  </h4>
);

SectionTitle.propTypes = {
  icon: PropTypes.string.isRequired,
  children: PropTypes.node.isRequired,
};

export default SectionTitle;
