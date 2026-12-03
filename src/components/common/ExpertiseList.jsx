import PropTypes from "prop-types";
import Icon from "./Icon";

/**
 * Bulleted list with blue check icons. Used by About section & About modal.
 */
const ExpertiseList = ({ items, classes = "" }) => (
  <ul className={"space-y-2 " + classes}>
    {items.map((item) => (
      <li key={item} className="flex items-center gap-3 text-[15px] text-slate-800">
        <Icon name="check_circle" filled classes="text-[20px] text-blue-600 shrink-0" />
        {item}
      </li>
    ))}
  </ul>
);

ExpertiseList.propTypes = {
  items: PropTypes.arrayOf(PropTypes.string).isRequired,
  classes: PropTypes.string,
};

export default ExpertiseList;
