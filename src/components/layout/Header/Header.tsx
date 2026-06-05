import { useState, useEffect } from "react";
import { Link, NavLink } from "react-router-dom";
import "./Header.css";
import logo from "../../../assets/Artboard-1.svg";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState<boolean>(false);

  const toggleMenu = () => setMenuOpen((prev) => !prev);
  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeMenu();
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, []);

  const navClass = ({ isActive }: { isActive: boolean }) =>
    `nav-link ${isActive ? "active-link" : ""}`;

  return (
    <header className="header">
      <Link to="/" className="header-logo" onClick={closeMenu}>
        <img src={logo} alt="SmartScore logo" />
      </Link>

      <div className="header-right">
        <nav className={`header-nav ${menuOpen ? "active" : ""}`}>
          <NavLink to="/cibil-score" className={navClass} onClick={closeMenu}>
            CIBIL Score
          </NavLink>
          <NavLink to="/about" className={navClass} onClick={closeMenu}>
            About Us
          </NavLink>
          <NavLink to="/contact" className={navClass} onClick={closeMenu}>
            Contact
          </NavLink>
        </nav>

        <button
          className={`hamburger ${menuOpen ? "active" : ""}`}
          onClick={toggleMenu}
          aria-label="Toggle Menu"
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}