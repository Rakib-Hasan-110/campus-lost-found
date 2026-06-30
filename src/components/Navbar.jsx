import { useState } from "react";
import { Menu, Moon, Sun, X } from "lucide-react";
import "./Navbar.css";

export default function Navbar() {
  const [isDark, setIsDark] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="navbar">
      <div className="container navbar__inner">
        <a className="navbar__brand" href="#home">
          <span className="navbar__logo" aria-hidden="true">
            🔖
          </span>
          Campus Lost &amp; Found
        </a>

        <nav className="navbar__links" aria-label="Primary">
          <a href="#home">Home</a>
          <a href="#latest-reports">Browse Items</a>
          <a href="#how-it-works">How it works</a>
          <a href="#faq">FAQ</a>
        </nav>

        <div className="navbar__actions">
          <button
            className="navbar__icon-btn"
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            onClick={() => setIsDark((v) => !v)}
          >
            {isDark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <a className="btn btn--dark navbar__submissions" href="#my-submissions">
            My Submissions
          </a>
          <button
            className="navbar__icon-btn navbar__menu-btn"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav className="navbar__mobile" aria-label="Mobile">
          <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>
          <a href="#latest-reports" onClick={() => setMenuOpen(false)}>Browse Items</a>
          <a href="#how-it-works" onClick={() => setMenuOpen(false)}>How it works</a>
          <a href="#faq" onClick={() => setMenuOpen(false)}>FAQ</a>
          <a href="#my-submissions" onClick={() => setMenuOpen(false)}>My Submissions</a>
        </nav>
      )}
    </header>
  );
}
