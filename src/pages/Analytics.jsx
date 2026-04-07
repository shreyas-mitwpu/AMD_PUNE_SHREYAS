import React from 'react';

const Analytics = () => {
  return (
    <section className="animate-slide">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
        <h2 className="section-title" style={{ marginBottom: 0 }}>Intelligence & Analytics</h2>
        <select style={{ padding: '0.75rem 1rem', borderRadius: '8px', background: 'var(--glass-bg)', color: 'var(--text-color)', border: '1px solid var(--glass-border)', fontSize: '1rem', fontWeight: 600 }}>
          <option>Last 7 Days</option>
          <option>Last 30 Days</option>
        </select>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', marginBottom: '2rem' }}>
        <div className="glass-panel" style={{ padding: '1.5rem', height: '280px', display: 'flex', flexDirection: 'column' }}>
          <h3 style={{ marginBottom: '1rem', borderBottom: '2px solid var(--glass-border)', paddingBottom: '0.75rem' }}>🔥 Calorie Burn Matrix</h3>
          <div style={{ flex: 1, display: 'flex', alignItems: 'flex-end', gap: '0.5rem', paddingBottom: '0.5rem' }}>
            {/* Simulated Chart Bars mapping history */}
            {[60, 80, 40, 90, 70, 50, 100].map((h, i) => (
              <div key={i} className="animate-fade" style={{ flex: 1, background: 'var(--secondary-color)', height: `${h}%`, borderRadius: '6px 6px 0 0', opacity: 0.85, animationDelay: `${i * 0.1}s` }}></div>
            ))}
          </div>
        </div>

        <div className="glass-panel" style={{ padding: '1.5rem', height: '280px', display: 'flex', flexDirection: 'column' }}>
          <h3 style={{ marginBottom: '1rem', borderBottom: '2px solid var(--glass-border)', paddingBottom: '0.75rem' }}>⚖️ Weight Delta</h3>
          <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <span className="text-muted" style={{ fontStyle: 'italic', fontWeight: 600 }}>Syncing Apple Health & Google Fit APIs...</span>
          </div>
        </div>
      </div>

      <div className="glass-panel" style={{ padding: '2rem' }}>
        <h3 style={{ marginBottom: '1.5rem', borderBottom: '2px solid var(--glass-border)', paddingBottom: '0.75rem' }}>⚠️ Predictive Deficiency Triggers</h3>
        <ul style={{ listStyle: 'none' }}>
           <li className="animate-fade" style={{ padding: '1rem 1.5rem', background: 'rgba(239, 68, 68, 0.05)', borderLeft: '5px solid #ef4444', marginBottom: '1rem', borderRadius: '6px' }}>
              <strong style={{ fontSize: '1.1rem', color: '#ef4444', display: 'block', marginBottom: '0.25rem' }}>Low Fiber Detected</strong>
              Your running 3-day average fiber intake is 12g. The local target recommendation is 25g.
           </li>
           <li className="animate-fade" style={{ padding: '1rem 1.5rem', background: 'rgba(234, 179, 8, 0.05)', borderLeft: '5px solid #eab308', borderRadius: '6px', animationDelay: '0.2s' }}>
              <strong style={{ fontSize: '1.1rem', color: '#eab308', display: 'block', marginBottom: '0.25rem' }}>Hydration Warning</strong>
              You have missed your 2.5L fluid optimization target 3 days this week.
           </li>
        </ul>
      </div>
    </section>
  );
};

export default Analytics;
