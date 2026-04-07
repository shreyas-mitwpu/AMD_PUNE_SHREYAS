import React from 'react';

const Navbar = () => {
  return (
    <nav className="navbar glass-panel animate-slide">
      <div className="navbar-brand">
        <span className="brand-icon">🍃</span>
        <h1>NutriVista</h1>
      </div>
      <ul className="navbar-links">
        <li><a href="#dashboard">Dashboard</a></li>
        <li><a href="#recipes">Recipes</a></li>
        <li><a href="#tracker">Tracker</a></li>
      </ul>
      <button className="btn-primary" aria-label="Get Started with Lumina Bites">Get Started</button>
    </nav>
  );
};

export default Navbar;
