import React from 'react';
import CalorieRing from './CalorieRing';
import MacroBar from './MacroBar';

const Dashboard = () => {
  return (
    <section className="dashboard-section animate-slide" id="dashboard">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
        <h2 className="section-title" style={{ marginBottom: 0 }}>Daily Insights</h2>
        <div style={{ display: 'flex', gap: '1rem' }}>
           <button className="btn-primary" aria-label="Quick log food">Log Food 📸</button>
           <button className="btn-secondary" aria-label="Log water">Log Water 💦</button>
        </div>
      </div>
      
      <div className="dashboard-grid">
        <div className="stagger-1">
          <CalorieRing />
        </div>
        <div className="stagger-2">
          <MacroBar />
        </div>
        
        <div className="glass-panel metric-card water-wave stagger-3">
          <h3>Water Intake</h3>
          <div className="water-tracker" style={{ margin: '2rem 0' }}>
            <span className="glass-cup filled" role="img" aria-label="water">💧</span>
            <span className="glass-cup filled" role="img" aria-label="water">💧</span>
            <span className="glass-cup filled" role="img" aria-label="water">💧</span>
            <span className="glass-cup filled" role="img" aria-label="water">💧</span>
            <span className="glass-cup empty" role="img" aria-label="water empty" style={{ opacity: 0.3 }}>💧</span>
          </div>
          <p className="metric-detail">2.0L / 2.5L</p>
          <button className="btn-secondary" style={{ marginTop: '1rem', width: '100%', fontSize: '0.9rem' }}>+ 250ml</button>
        </div>

        <div className="glass-panel metric-card stagger-4">
           <h3>AI Health Insights</h3>
           <div style={{ background: 'var(--glass-bg)', border: '1px solid var(--glass-border)', padding: '1.5rem', borderRadius: '12px', marginTop: '1rem', width: '100%', textAlign: 'left' }}>
             <p className="text-muted" style={{ fontStyle: 'italic', fontSize: '0.95rem', lineHeight: '1.6' }}>"You're tracking perfectly on protein today. Consider substituting refined carbs with a complex option at dinner to maintain your Muscle Gain goals."</p>
           </div>
           <button className="btn-primary" style={{ marginTop: '1.5rem', width: '100%', fontSize: '0.9rem' }}>Ask AI Assistant</button>
        </div>
      </div>
    </section>
  );
};

export default Dashboard;
