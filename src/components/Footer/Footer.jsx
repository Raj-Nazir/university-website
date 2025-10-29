import React from "react";
import "./Footer.css";

const Footer = () => {
  return (
    <footer id="contact" className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3 className="footer-title">Excellence University</h3>
            <p className="footer-description">
              Empowering minds, shaping futures, and building leaders since
              1950.
            </p>
            <div className="footer-social">
              <a href="#facebook" aria-label="Facebook">
                f
              </a>
              <a href="#twitter" aria-label="Twitter">
                𝕏
              </a>
              <a href="#instagram" aria-label="Instagram">
                📷
              </a>
              <a href="#linkedin" aria-label="LinkedIn">
                in
              </a>
            </div>
          </div>

          <div className="footer-section">
            <h4 className="footer-heading">Quick Links</h4>
            <ul className="footer-links">
              <li>
                <a href="#about">About Us</a>
              </li>
              <li>
                <a href="#programs">Programs</a>
              </li>
              <li>
                <a href="#admissions">Admissions</a>
              </li>
              <li>
                <a href="#research">Research</a>
              </li>
              <li>
                <a href="#campus">Campus Life</a>
              </li>
            </ul>
          </div>

          <div className="footer-section">
            <h4 className="footer-heading">Resources</h4>
            <ul className="footer-links">
              <li>
                <a href="#library">Library</a>
              </li>
              <li>
                <a href="#portal">Student Portal</a>
              </li>
              <li>
                <a href="#careers">Careers</a>
              </li>
              <li>
                <a href="#alumni">Alumni</a>
              </li>
              <li>
                <a href="#news">News</a>
              </li>
            </ul>
          </div>

          <div className="footer-section">
            <h4 className="footer-heading">Contact</h4>
            <ul className="footer-contact">
              <li>📍 123 University Ave, City, State 12345</li>
              <li>📞 +1 (555) 123-4567</li>
              <li>✉️ info@university.edu</li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; 2025 Excellence University. All rights reserved.</p>
          <div className="footer-legal">
            <a href="#privacy">Privacy Policy</a>
            <a href="#terms">Terms of Service</a>
            <a href="#accessibility">Accessibility</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
