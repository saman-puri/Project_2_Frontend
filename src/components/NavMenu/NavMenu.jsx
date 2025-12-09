import { Link } from 'react-router-dom';
import './NavMenu.css';

function NavMenu() {
  return (
    <ul className="nav-menu">
      <li className="nav-item">
        <Link to="/" className="nav-link">Home</Link>
      </li>
      <li className="nav-item">
        <Link to="/destinations" className="nav-link">Destinations</Link>
      </li>
      <li className="nav-item">
        <Link to="/gallery" className="nav-link">Gallery</Link>
      </li>
      <li className="nav-item">
        <Link to="/tips" className="nav-link">Travel Tips</Link>
      </li>
      <li className="nav-item">
        <Link to="/about" className="nav-link">About Me</Link>
      </li>
    </ul>
  );
}

export default NavMenu;
