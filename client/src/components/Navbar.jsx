import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FiBox, FiMessageCircle, FiHome, FiCpu, FiMenu, FiX } from 'react-icons/fi';

export default function Navbar() {
  const location = useLocation();
  const path = location.pathname;
  const [isOpen, setIsOpen] = useState(false);

  // Close menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [path]);

  return (
    <nav className="navbar">
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', width: '100%', alignItems: 'center' }}>
        <Link to="/" className="navbar-logo" onClick={() => setIsOpen(false)}>
          PROTO<span>ZOA</span>
        </Link>
        <div className={`navbar-links ${isOpen ? 'open' : ''}`}>
          <Link
            to="/"
            className={`navbar-link ${path === '/' ? 'active' : ''}`}
            onClick={() => setIsOpen(false)}
          >
            <FiHome size={14} />
            Home
          </Link>
          <Link
            to="/projectkits"
            className={`navbar-link ${path === '/projectkits' ? 'active' : ''}`}
            onClick={() => setIsOpen(false)}
          >
            <FiBox size={14} />
            Project Kits
          </Link>
          <Link
            to="/custom-projects"
            className={`navbar-link ${path === '/custom-projects' ? 'active' : ''}`}
            onClick={() => setIsOpen(false)}
          >
            <FiCpu size={14} />
            Custom Projects
          </Link>
          <Link
            to="/contact"
            className={`navbar-link ${path === '/contact' ? 'active' : ''}`}
            onClick={() => setIsOpen(false)}
          >
            <FiMessageCircle size={14} />
            Contact Us
          </Link>
        </div>
        <button className="mobile-menu-btn" onClick={() => setIsOpen(!isOpen)} aria-label="Toggle menu">
          {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
        </button>
      </div>
    </nav>
  );
}
