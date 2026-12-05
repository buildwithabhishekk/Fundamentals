import { NavLink } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
  return (
    <nav>
      <ul>
        <NavLink
          className={(e) => {
            return e.isActive ? "active" : "";
          }}
          to="/"
        >
          Home
        </NavLink>
        <NavLink
          className={(e) => {
            return e.isActive ? "active" : "";
          }}
          to="/about"
        >
          About
        </NavLink>
        <NavLink
          className={(e) => {
            return e.isActive ? "active" : "";
          }}
          to="/contact"
        >
          Contact
        </NavLink>
        <NavLink
          className={(e) => {
            return e.isActive ? "active" : "";
          }}
          to="/login"
        >
          Login
        </NavLink>
      </ul>
    </nav>
  );
};

export default Navbar;
