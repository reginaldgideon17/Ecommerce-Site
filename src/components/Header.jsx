import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import {
  Menu,
  Search,
  Heart,
  ShoppingBag,
  UserRound,
  X,
  ChevronDown,
  Zap,
  Headphones,LogOut
} from "lucide-react";
import { useStore } from "../store/StoreContext.jsx";
import { useAuth } from "../store/AuthContext.jsx";
export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const navigate = useNavigate();
  const { cartCount, wishlist } = useStore();
  const { user, logout } = useAuth();
  const submitSearch = (event) => {
    event.preventDefault();
    navigate(`/shop${query ? `?search=${encodeURIComponent(query)}` : ""}`);
    setSearchOpen(false);
  };
  const navLinks = [
    ["Home", "/"],
    ["Shop", "/shop"],
    ["Departments", "/shop"],
    ["Deals", "/deals"],
    ["About", "/about"],
  ];
  return (
    <>
      <div className="announcement">
        <Zap size={14} fill="currentColor" />{" "}
        <span>Seasonal finds — up to 30% off across every department</span>{" "}
        <Link to="/deals">
          Shop deals <span aria-hidden="true">→</span>
        </Link>
      </div>
      <header className="site-header">
        <div className="header-inner">
          <button
            className="icon-button mobile-menu-button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
          <Link className="brand-lockup" to="/" aria-label="Nova Market home">
            <span className="brand-mark">N</span>
            <span className="brand-name">
              nova<span>market</span>
              <small>GOOD FINDS, EVERY DAY</small>
            </span>
          </Link>
          <nav
            className={`main-nav ${menuOpen ? "main-nav--open" : ""}`}
            aria-label="Main navigation"
          >
            {navLinks.map(([label, path]) => (
              <NavLink
                key={label}
                to={path}
                end={path === "/"}
                onClick={() => setMenuOpen(false)}
              >
                {label}
                {label === "Shop" && <ChevronDown size={13} />}
              </NavLink>
            ))}
          </nav>
          <div className="header-actions">
            <button
              className="icon-button header-search-button"
              onClick={() => setSearchOpen(!searchOpen)}
              aria-label="Search"
            >
              <Search />
            </button>
           <Link
  className="icon-button header-account"
  to={user ? "/account" : "/login"}
  aria-label={user ? "Account" : "Sign in"}
>
  <UserRound />
</Link>
{user && (
  <button
    className="icon-button"
    aria-label="Log out"
    onClick={() => {
      logout();
      navigate("/");
    }}
  >
    <LogOut />
  </button>
)}
            <Link
              className="icon-button header-wishlist"
              to="/wishlist"
              aria-label="Wishlist"
            >
              <Heart />
              {wishlist.length > 0 && (
                <span className="icon-count">{wishlist.length}</span>
              )}
            </Link>
            <Link
              className="icon-button cart-action"
              to="/cart"
              aria-label={`Cart, ${cartCount} items`}
            >
              <ShoppingBag />
              <span className="icon-count">{cartCount}</span>
            </Link>
            <a className="support-link" href="tel:+18005550124">
              <Headphones size={17} />
              <span>
                <small>Need help?</small>1 (800) 555-0124
              </span>
            </a>
          </div>
        </div>
        {searchOpen && (
          <form className="search-popover" onSubmit={submitSearch}>
            <Search size={18} />
            <input
              autoFocus
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search clothing, home, electronics, and more..."
            />
            <button className="button button--primary button--small">
              Search
            </button>
          </form>
        )}
      </header>
    </>
  );
}
