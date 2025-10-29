import React, { useState, useEffect } from "react";
import "./Navbar.css";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <nav className={`navbar ${isScrolled ? "navbar-scrolled" : ""}`}>
      <div className="container navbar-container">
        <a href="#home" className="navbar-logo">
          <span className="logo-text">University</span>
        </a>

        <button
          className={`navbar-toggle ${isMobileMenuOpen ? "active" : ""}`}
          onClick={toggleMobileMenu}
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <ul className={`navbar-menu ${isMobileMenuOpen ? "active" : ""}`}>
          <li>
            <a href="#home" onClick={closeMobileMenu}>
              Home
            </a>
          </li>
          <li>
            <a href="#about" onClick={closeMobileMenu}>
              About
            </a>
          </li>
          <li>
            <a href="#programs" onClick={closeMobileMenu}>
              Programs
            </a>
          </li>
          <li>
            <a href="#faculty" onClick={closeMobileMenu}>
              Faculty
            </a>
          </li>
          <li>
            <a href="#events" onClick={closeMobileMenu}>
              Events
            </a>
          </li>
          <li>
            <a href="#contact" onClick={closeMobileMenu}>
              Contact
            </a>
          </li>
          <li className="navbar-cta">
            <a
              href="#apply"
              className="btn btn-accent"
              onClick={closeMobileMenu}
            >
              Apply Now
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
