import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import './Navbar.css';

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  const handleLogout = () => {
    logout();
    closeMenu();
    navigate('/');
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="logo-link" onClick={closeMenu}>
          <div className="logo">
            <div className="logo-icon">
              <svg viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="30" cy="30" r="28" stroke="url(#gradient1)" strokeWidth="2"/>
                <path d="M20 25C20 21 23 18 27 18H33C37 18 40 21 40 25V30C40 34 37 37 33 37H27C23 37 20 34 20 30V25Z" 
                      fill="url(#gradient2)" opacity="0.9"/>
                <path d="M40 28C42 28 44 26.5 44 24C44 21.5 42 20 40 20" 
                      stroke="url(#gradient1)" strokeWidth="2" strokeLinecap="round"/>
                <path d="M22 37V40C22 41.5 23.5 43 25 43H35C36.5 43 38 41.5 38 40V37" 
                      stroke="url(#gradient1)" strokeWidth="2" strokeLinecap="round"/>
                <path d="M26 23C26 23 27 21 30 21C33 21 34 23 34 23" 
                      stroke="white" strokeWidth="1.5" strokeLinecap="round" opacity="0.4"/>
                <defs>
                  <linearGradient id="gradient1" x1="0" y1="0" x2="60" y2="60" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#D4A574"/>
                    <stop offset="100%" stopColor="#E8B86D"/>
                  </linearGradient>
                  <linearGradient id="gradient2" x1="20" y1="18" x2="40" y2="37" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#D4A574"/>
                    <stop offset="100%" stopColor="#C89461"/>
                  </linearGradient>
                </defs>
              </svg>
            </div>
            <div className="logo-text">
              <span className="logo-cafe">Cafe</span>
              <span className="logo-delight">Delight</span>
            </div>
          </div>
        </Link>

        <input 
          type="checkbox" 
          id="menu-toggle" 
          checked={isMenuOpen}
          onChange={toggleMenu}
        />
        <label htmlFor="menu-toggle" className="hamburger-lines">
          <span className="line line1"></span>
          <span className="line line2"></span>
          <span className="line line3"></span>
        </label>

        <ul className="navbar-links">
          <li><Link to="/" onClick={closeMenu}>Home</Link></li>
          <li><Link to="/about" onClick={closeMenu}>About</Link></li>
          <li><Link to="/menu" onClick={closeMenu}>Menu</Link></li>
          <li><Link to="/contact" onClick={closeMenu}>Contact</Link></li>
          {isAuthenticated ? (
            <li><button onClick={handleLogout} className="logout-btn">Logout</button></li>
          ) : (
            <li><Link to="/login" className="login-btn" onClick={closeMenu}>Login</Link></li>
          )}
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
