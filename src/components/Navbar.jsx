import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="navbar glass-panel animate-slide">
      <div className="navbar-brand">
        <span className="brand-icon">🍃</span>
        <h1>Lumina Bites</h1>
      </div>
      <ul className="navbar-links">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/lunch">Lunch AI</Link></li>
      </ul>
      <Link to="/login" className="btn-primary" style={{ textDecoration: 'none', display: 'inline-block' }} aria-label="Go to login page">Login</Link>
    </nav>
  );
};

export default Navbar;
