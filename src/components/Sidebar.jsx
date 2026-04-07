import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Sidebar = () => {
  const location = useLocation();
  const isActive = (path) => location.pathname === path ? 'active' : '';

  return (
    <aside className="app-sidebar glass-panel">
      <div className="sidebar-brand">
        <span className="brand-icon" role="img" aria-label="leaf">🍃</span>
        <h1>Lumina</h1>
      </div>
      <nav className="sidebar-nav">
        <Link to="/" className={isActive('/')}>📊 Dashboard</Link>
        <Link to="/food-log" className={isActive('/food-log')}>📸 Food Log</Link>
        <Link to="/meal-plan" className={isActive('/meal-plan')}>📅 Meal Plan</Link>
        <Link to="/recipes" className={isActive('/recipes')}>🍳 Recipes</Link>
        <Link to="/analytics" className={isActive('/analytics')}>📈 Analytics</Link>
        <Link to="/chat" className={isActive('/chat')}>💬 AI Concierge</Link>
        <Link to="/gamification" className={isActive('/gamification')}>🚀 Journey & XP</Link>
        <Link to="/community" className={isActive('/community')}>🌍 Community</Link>
        <Link to="/profile" className={isActive('/profile')}>⚙️ Profile & Health</Link>
      </nav>
    </aside>
  );
};

export default Sidebar;
