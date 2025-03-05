import { useState, useEffect, useContext } from "react";
import { Link } from "react-router-dom";
import "@/Styles/nav.css";
import CartButton from "./CartButton";
import DataContext from "@/context/DataContext";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchResult, setSearchresult] = useState('')
  const { alldogProducts, allCatProducts } = useContext(DataContext)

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

  const handleSearch = (e) => {
    setSearchresult(e.target.value)
    console.log(e.target.value);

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
          <li> <input type="search"
            placeholder="Search"
            className="search-bar"
            value={searchResult}
            onChange={(e) => handleSearch(e)}
          />
          </li>
        </ul>

        <div className="cart-icon-container">
          <CartButton />
        </div>

      </div>
    </nav>
  );
};

export default Navbar;