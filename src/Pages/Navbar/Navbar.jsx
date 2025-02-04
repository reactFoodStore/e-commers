import { useState, useEffect, useContext } from "react";
import DataContext from "@/context/DataContext";
import { Link } from "react-router-dom";
import { BsCart } from "react-icons/bs";
//<BsCart />
import { BsCartCheck } from "react-icons/bs";
//<BsCartCheck />
import "@/Styles/nav.css";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { cart } = useContext(DataContext)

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
          <li><Link to='/about' onClick={closeMenu}>About</Link></li>
          <li><Link to='/contact' onClick={closeMenu}>Contact</Link></li>
          <li><Link to='/' onClick={closeMenu}>Something else</Link></li>
          <li> <input type="search" placeholder="Search" /></li>
        </ul>

        <div className="cart-info">
          {cart.length ? <BsCartCheck className="nav-cart-icon" /> : <BsCart className="nav-cart-icon" />}
          {cart.length > 0 && <p>{cart.length}</p>}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;