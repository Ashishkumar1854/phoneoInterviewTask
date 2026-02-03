import React from "react";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section">
          <h3>Social Agency</h3>
          <p>
            Your trusted partner for social media management and digital
            marketing.
          </p>
        </div>
        <div className="footer-section">
          <h4>Quick Links</h4>
          <ul>
            <li>
              <a href="/">Home</a>
            </li>
            <li>
              <a href="/services">Services</a>
            </li>
          </ul>
        </div>
        <div className="footer-section">
          <h4>Contact</h4>
          <p>Email: phoneo@socialagency.com</p>
          <p>Phone: (+91) 6266785685</p>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; 2026 Social Agency. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
