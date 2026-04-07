import React, { useState, useEffect } from 'react';

const PredictiveAlerts = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(true);
    }, 4500); // Alert pops up after simulated baseline tracking analysis
    
    return () => clearTimeout(timer);
  }, []);

  if (!visible) return null;

  return (
    <div className="animate-slide" style={{ 
        position: 'fixed', 
        bottom: '2rem', 
        left: '50%',
        transform: 'translateX(-50%)',
        background: 'var(--bg-color)', 
        borderLeft: '5px solid var(--secondary-color)', 
        padding: '1.25rem 1.5rem', 
        borderRadius: '12px', 
        boxShadow: '0 15px 35px rgba(0,0,0,0.15)', 
        zIndex: 2000, 
        maxWidth: '450px',
        width: '90%',
        border: '1px solid var(--glass-border)'
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
        <strong style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-color)', fontSize: '1.1rem' }}>💡 Smart Swap Timing Warning</strong>
        <button aria-label="Close prediction alert" onClick={() => setVisible(false)} style={{ background: 'var(--glass-bg)', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', width: '28px', height: '28px', borderRadius: '50%', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>✕</button>
      </div>
      <p style={{ fontSize: '0.95rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>Our AI detects you historically spike carbs around 4 PM. If you preemptively swap your usual snack for 20g of almonds, you will satisfy your fat macros permanently today!</p>
    </div>
  );
};

export default PredictiveAlerts;
