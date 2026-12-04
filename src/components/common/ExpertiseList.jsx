import PropTypes from "prop-types";
import Icon from "./Icon";

/**
 * Checklist with blue check icons. Used by About section, About modal & Project modal.
 * `twoColumns` lays the items out in two columns on larger screens.
 */
const ExpertiseList = ({ items, twoColumns = false, classes = "" }) => (
  <ul
    className={
      (twoColumns ? "grid gap-x-8 gap-y-3 sm:grid-cols-2 " : "space-y-2 ") + classes
    }
  >
    {items.map((item) => (
      <li key={item} className="flex items-start gap-3 text-[15px] leading-snug text-slate-800">
        <Icon name="check_circle" filled classes="text-[20px] text-blue-600 shrink-0 mt-px" />
        {item}
      </li>
    ))}
  </ul>
);

ExpertiseList.propTypes = {
  items: PropTypes.arrayOf(PropTypes.string).isRequired,
  twoColumns: PropTypes.bool,
  classes: PropTypes.string,
};

export default ExpertiseList;
