import { Link } from 'react-router-dom';
import './Footer.css';

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="main-footer">
      <div className="footer-container">
        {/* Footer Top Section */}
        <div className="footer-top">
          <div className="footer-column">
            <h3 className="footer-title">Trek Blog</h3>
            <p className="footer-description">
              Documenting adventures across the Himalayas. Join me on this journey through 
              breathtaking landscapes and cultural discoveries.
            </p>
          </div>

          <div className="footer-column">
            <h4 className="footer-heading">Quick Links</h4>
            <ul className="footer-links">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/destinations">Destinations</Link></li>
              <li><Link to="/gallery">Gallery</Link></li>
              <li><Link to="/tips">Travel Tips</Link></li>
              <li><Link to="/about">About me</Link></li>
            </ul>
          </div>

          <div className="footer-column">
            <h4 className="footer-heading">Follow Me</h4>
            <div className="social-links">
              <a href="#" className="social-link" aria-label="Facebook">
                <span>📘</span>
              </a>
              <a href="#" className="social-link" aria-label="Instagram">
                <span>📷</span>
              </a>
              <a href="#" className="social-link" aria-label="Twitter">
                <span>🐦</span>
              </a>
            </div>
          </div>
        </div>

        {/* Footer Bottom Section */}
        <div className="footer-bottom">
          <p className="copyright">
            © {currentYear} Trek Blog. All rights reserved.
          </p>
          
          </div>
        </div>
    </footer>
  );
}

export default Footer;
