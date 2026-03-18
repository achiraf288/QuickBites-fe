import React, { useContext, useState, useRef, useEffect } from "react";
import "./Navbar.css";
import { assets } from "../../assets/assets";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { StoreContext } from "../../context/StoreContext";

const Navbar = ({ setShowLogin }) => {
  const [menu, setMenu] = useState("home");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();
  const location = useLocation();
  const searchRef = useRef(null);
  const profileRef = useRef(null);

  const { getTotalCartAmount } = useContext(StoreContext);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setSearchOpen(false);
      }
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setProfileOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const toggleMobileMenu = () => {
    setMobileOpen(!mobileOpen);
  };

  const handleLogoClick = () => {
    setMenu("home");
    navigate("/");
    window.scrollTo(0, 0);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
      setSearchOpen(false);
      setSearchQuery("");
    }
  };

  return (
    <header className="navbar glass-surface">
      <div className="logo-container" onClick={handleLogoClick} style={{ cursor: 'pointer' }}>
        <img src={assets.logo} alt="logo" className="logo" />
        <div className="brand">
          <span className="brand-kicker">Speedy & Fresh</span>
          <span className="brand-name">QuickBite</span>
        </div>
      </div>

      <nav className={mobileOpen ? "navbar-menu mobile-show" : "navbar-menu"}>
        <Link
          to="/"
          onClick={() => {
            setMenu("home");
            setMobileOpen(false);
            window.scrollTo(0, 0);
          }}
          className={menu === "home" ? "active" : ""}
        >
          Discover
        </Link>

        <a
          href="#explore-menu"
          onClick={() => {
            setMenu("menu");
            setMobileOpen(false);
          }}
          className={menu === "menu" ? "active" : ""}
        >
          Categories
        </a>

        <a
          href="#food-display"
          onClick={() => {
            setMenu("popular");
            setMobileOpen(false);
          }}
          className={menu === "popular" ? "active" : ""}
        >
          Trending
        </a>

        <a
          href="#app-download"
          onClick={() => {
            setMenu("mobile-app");
            setMobileOpen(false);
          }}
          className={menu === "mobile-app" ? "active" : ""}
        >
          Get App
        </a>

        <a
          href="#footer"
          onClick={() => {
            setMenu("contact");
            setMobileOpen(false);
          }}
          className={menu === "contact" ? "active" : ""}
        >
          Support
        </a>
      </nav>

      <div className="navbar-center" ref={searchRef}>
        <div className={`search-container ${searchOpen ? 'search-open' : ''}`}>
          <button 
            className="search-toggle"
            onClick={() => setSearchOpen(!searchOpen)}
          >
            <img src={assets.search_icon} alt="search" className="search-icon" />
          </button>
          <form onSubmit={handleSearch} className="search-form">
            <input
              type="text"
              placeholder="Search for dishes..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="search-input"
            />
            <button type="submit" className="search-submit">
              <img src={assets.search_icon} alt="search" />
            </button>
          </form>
        </div>
      </div>

      <div className="navbar-right">
        <div className="profile-section" ref={profileRef}>
          <button 
            className="profile-btn"
            onClick={() => setProfileOpen(!profileOpen)}
          >
            <img src={assets.profile_icon} alt="profile" className="profile-icon" />
          </button>
          <div className={`profile-dropdown ${profileOpen ? 'dropdown-open' : ''}`}>
            <Link to="/profile" className="dropdown-item">
              <img src={assets.profile_icon} alt="profile" />
              <span>My Profile</span>
            </Link>
            <Link to="/orders" className="dropdown-item">
              <img src={assets.basket_icon} alt="orders" />
              <span>My Orders</span>
            </Link>
            <Link to="/favorites" className="dropdown-item">
              <img src={assets.add_icon_green} alt="favorites" />
              <span>Favorites</span>
            </Link>
            <button className="dropdown-item logout-btn">
              <img src={assets.logout_icon} alt="logout" />
              <span>Logout</span>
            </button>
          </div>
        </div>
        
        <button className="ghost-btn" onClick={() => setShowLogin(true)}>
          Get Started
        </button>
        <Link to="/cart" className="cart-chip">
          <img src={assets.basket_icon} alt="cart" />
          <span>Order</span>
          {getTotalCartAmount() > 0 && <span className="dot"></span>}
        </Link>
        <div className="hamburger" onClick={toggleMobileMenu}>
          <div className={mobileOpen ? "bar open" : "bar"}></div>
          <div className={mobileOpen ? "bar open" : "bar"}></div>
          <div className={mobileOpen ? "bar open" : "bar"}></div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
