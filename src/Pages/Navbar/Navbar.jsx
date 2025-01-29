import { useState, useEffect } from "react";
import "./../../Styles/nav.css";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const closeMenu = () => {
    setMenuOpen(!menuOpen)
  }

  return (
    <nav className={`navbar ${scrolled ? "scrolled" : ""}`}>
      <div className="container">
        <div className="logo">
          <a href="/">Your Logo</a>
        </div>

        {/* Хамбургер бутон */}
        <div className="menu-icon" onClick={closeMenu}>
          <div className={`bar ${menuOpen ? "open" : ""}`}></div>
          <div className={`bar ${menuOpen ? "open" : ""}`}></div>
          <div className={`bar ${menuOpen ? "open" : ""}`}></div>
        </div>

        {/* Навигационни линкове */}
        <ul className={`nav-links ${menuOpen ? "active" : ""}`}>
          <li><a href="#" onClick={closeMenu}>About</a></li>
          <li><a href="#">Portfolio</a></li>
          <li><a href="#">Services</a></li>
          <li><a href="#">Contact</a></li>
          <li> <input type="search" placeholder="Search"/></li>
         
        </ul>

        <div>
          🛒
        </div>
      </div>
    </nav>
  );
};

export default Navbar;