import React from 'react';

const Dashboard = () => {
  return (
    <section className="dashboard-section animate-slide" id="dashboard" style={{ animationDelay: '0.2s' }}>
      <h2 className="section-title">Daily Insights</h2>
      <div className="dashboard-grid">
        <div className="glass-panel metric-card">
          <h3>Calories</h3>
          <div className="progress-ring">
            <svg viewBox="0 0 36 36" className="circular-chart green">
              <path className="circle-bg"
                d="M18 2.0845
                  a 15.9155 15.9155 0 0 1 0 31.831
                  a 15.9155 15.9155 0 0 1 0 -31.831"
              />
              <path className="circle"
                strokeDasharray="75, 100"
                d="M18 2.0845
                  a 15.9155 15.9155 0 0 1 0 31.831
                  a 15.9155 15.9155 0 0 1 0 -31.831"
              />
              <text x="18" y="20.35" className="percentage">75%</text>
            </svg>
          </div>
          <p className="metric-detail">1,850 / 2,400 kcal</p>
        </div>
        
        <div className="glass-panel metric-card" style={{ animationDelay: '0.3s' }}>
          <h3>Protein</h3>
          <div className="progress-bar-container">
            <div className="progress-bar" style={{ width: '80%' }}></div>
          </div>
          <p className="metric-detail">120g / 150g</p>
        </div>
        
        <div className="glass-panel metric-card" style={{ animationDelay: '0.4s' }}>
          <h3>Water Intake</h3>
          <div className="water-tracker">
            <span className="glass-cup filled" role="img" aria-label="water">💧</span>
            <span className="glass-cup filled" role="img" aria-label="water">💧</span>
            <span className="glass-cup filled" role="img" aria-label="water">💧</span>
            <span className="glass-cup filled" role="img" aria-label="water">💧</span>
            <span className="glass-cup empty" role="img" aria-label="water empty">💧</span>
          </div>
          <p className="metric-detail">2.0L / 2.5L</p>
        </div>
      </div>
    </section>
  );
};

export default Dashboard;
