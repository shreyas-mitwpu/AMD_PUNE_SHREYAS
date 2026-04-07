import React from 'react';
import { useAppContext } from '../context/AppContext';

const Header = () => {
  const { user } = useAppContext();
  
  return (
    <header className="app-header glass-panel">
      <div className="header-greeting">
        <h2>Good Afternoon, {user.name} <span role="img" aria-label="sun">☀️</span></h2>
        <p className="text-muted">Target: {user.goal}</p>
      </div>
      <div className="header-actions">
        <button className="icon-btn" aria-label="Notifications">🔔</button>
        <div className="avatar">{user.name.charAt(0)}</div>
      </div>
      <div className="health-context-bar">
        <div className="health-context-fill"></div>
      </div>
    </header>
  );
};

export default Header;
