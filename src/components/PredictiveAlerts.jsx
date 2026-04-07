import React, { useState, useEffect } from 'react';
import { useAppContext } from '../context/AppContext';

const PredictiveAlerts = () => {
  const [visible, setVisible] = useState(false);
  const { user } = useAppContext();

  useEffect(() => {
    // Proactive trigger: if user is logged in but water is low
    if (user && user.waterIntake < 2.5) {
      const timer = setTimeout(() => {
        setVisible(true);
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [user.waterIntake]);

  if (!visible) return null;

  return (
    <div className="animate-slide page-transition" style={{ 
        position: 'fixed', 
        bottom: '2rem', 
        left: '50%',
        transform: 'translateX(-50%)',
        background: 'var(--glass-bg)', 
        backdropFilter: 'blur(16px)',
        borderLeft: '5px solid var(--secondary-color)', 
        padding: '1.5rem 2rem', 
        borderRadius: '16px', 
        boxShadow: 'var(--glass-shadow)', 
        zIndex: 2000, 
        maxWidth: '500px',
        width: '90%',
        border: '1px solid var(--glass-border)'
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
        <strong style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: 'var(--primary-color)', fontSize: '1.2rem' }}>
          <span>💡</span> AI Hydration Pulse
        </strong>
        <button aria-label="Close prediction alert" onClick={() => setVisible(false)} style={{ background: 'transparent', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', fontSize: '1.2rem' }}>✕</button>
      </div>
      <p style={{ fontSize: '1rem', color: 'var(--text-color)', lineHeight: 1.6 }}>
        {user.waterIntake < 1.0 
          ? "Critical: You've only tracked 1.0L today. Your upcoming Focus block in Google Calendar requires peak hydration to avoid mental fatigue. Sip 500ml now!" 
          : "Optimization: You're at 2.0L. A final 500ml boost will hit your target and satisfy your recovery metrics before dinner."}
      </p>
      <div className="health-context-bar" style={{ position: 'relative', marginTop: '1rem', borderRadius: '4px' }}>
         <div className="health-context-fill" style={{ width: `${(user.waterIntake / 2.5) * 100}%` }}></div>
      </div>
    </div>
  );
};

export default PredictiveAlerts;
