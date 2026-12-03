import PropTypes from "prop-types";
import { navItems } from "../data/site";

const Navbar = ({ navOpen, activeId, onNavigate }) => (
  <nav className={"navbar " + (navOpen ? "active" : "")}>
    {navItems.map(({ label, id }) => (
      <a
        key={id}
        href={`#${id}`}
        className={"nav-link " + (activeId === id ? "active" : "")}
        onClick={onNavigate}
      >
        {label}
      </a>
    ))}
    <a href="#contact" className="nav-link md:hidden" onClick={onNavigate}>
      Contact
    </a>
  </nav>
);

Navbar.propTypes = {
  navOpen: PropTypes.bool.isRequired,
  activeId: PropTypes.string.isRequired,
  onNavigate: PropTypes.func,
};

export default Navbar;
