import { Link } from 'react-router-dom';
import NavMenu from '../NavMenu/NavMenu';
import './Header.css';

function Header() {
  return (
    <header className="main-header">
      <nav className="navbar">
        <div className="nav-container">
          <Link to="/" className="logo">
            <span className="logo-icon">🏔️</span>
            <span className="logo-text">Trek Blog</span>
          </Link>
          <NavMenu />
        </div>
      </nav>
    </header>
  );
}

export default Header;
