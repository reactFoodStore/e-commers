import { useState, useEffect, useContext } from "react";
import DataContext from "@/context/DataContext";
import { Link } from "react-router-dom";
import "@/Styles/nav.css";
import CartButton from "./CartButton";
import SearchBar from "./SearchBar";

const Navbar = ({ isLoading }) => {
  const { cart, setCart } = useContext(DataContext);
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
          <li >
            <SearchBar closeMenu={closeMenu} />
          </li>
        </ul>

        {!isLoading && 
          <div className="cart-icon-container"  >
            <CartButton
              cart={cart}
              setCart={setCart}
            />
          </div>
        }
      </div>
    </nav>
  );
};

export default Navbar;