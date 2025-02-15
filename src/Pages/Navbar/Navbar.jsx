import { useState, useEffect, useContext } from "react";
import DataContext from "@/context/DataContext";
import { Link } from "react-router-dom";
import "@/Styles/nav.css";
import CartButton from "./CartButton";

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

  const handleCloseMenu = () => {
    setMenuOpen(false)
  }

  return (
    <nav className={`navbar ${scrolled ? "scrolled" : ""}`}>
      <div className="container">
        <div className="logo">
          <Link to='/' onClick={() => setMenuOpen(false)}>Zoo Store</Link>
        </div>

        {/* Хамбургер бутон */}
        <div className="menu-icon" onClick={closeMenu}>
          <div className={`bar ${menuOpen ? "open" : ""}`}></div>
          <div className={`bar ${menuOpen ? "open" : ""}`}></div>
          <div className={`bar ${menuOpen ? "open" : ""}`}></div>
        </div>

        {/* Навигационни линкове */}
        <ul className={`nav-links ${menuOpen ? "active" : ""}`}>
          <li><Link to='/about' onClick={handleCloseMenu} >About</Link></li>
          <li><Link to='/contact' onClick={handleCloseMenu} >Contact</Link></li>
          <li><Link to='/' onClick={handleCloseMenu} >Something else</Link></li>
          <li> <input type="search" placeholder="Search" className="search-bar" /></li>
        </ul>

        <div className="cart-icon-container">
          <CartButton />
        </div>
       
      </div>
    </nav>
  );
};

export default Navbar;