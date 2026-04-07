import React from 'react';

const Gamification = () => {
  return (
    <section className="animate-slide">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
           <h2 className="section-title" style={{ marginBottom: '0.5rem' }}>Your Journey</h2>
           <p className="text-muted" style={{ fontSize: '1.1rem' }}>Level 4: <strong style={{ color: 'var(--primary-color)' }}>Nutrition Novice</strong></p>
        </div>
        <div style={{ textAlign: 'right', background: 'var(--glass-bg)', padding: '1rem 2rem', borderRadius: '16px', boxShadow: 'var(--glass-shadow)', border: '1px solid var(--glass-border)' }}>
           <h3 style={{ fontSize: '2.5rem', color: 'var(--secondary-color)', margin: 0 }}>🔥 12</h3>
           <p className="text-muted" style={{ margin: 0, fontWeight: 600 }}>Day Burn Streak</p>
        </div>
      </div>

      <div className="glass-panel" style={{ padding: '2rem', marginBottom: '3rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', fontWeight: 600, fontSize: '1.1rem' }}>
           <span>XP to Level 5</span>
           <span style={{ color: 'var(--primary-color)' }}>1,450 / 2,000 XP</span>
        </div>
        <div className="progress-bar-container" style={{ height: '16px', margin: 0, background: 'var(--bg-color-alt)' }}>
           <div className="progress-bar animate-fade" style={{ width: '72%', background: 'linear-gradient(90deg, var(--primary-color), var(--secondary-color))' }}></div>
        </div>
      </div>

      <h3 style={{ marginBottom: '1.5rem', fontSize: '1.5rem' }}>Active Challenges</h3>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem', marginBottom: '4rem' }}>
         <div className="glass-panel animate-fade" style={{ padding: '2rem', borderLeft: '6px solid var(--primary-color)' }}>
            <h4 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>💧 Hydration Hero</h4>
            <p className="text-muted" style={{ fontSize: '0.95rem', marginBottom: '1.5rem' }}>Exceed 2.5L of water mapping for 7 consecutive days.</p>
            <div className="progress-bar-container" style={{ margin: 0, height: '10px' }}>
               <div className="progress-bar" style={{ width: '42%' }}></div>
            </div>
            <p style={{ textAlign: 'right', fontSize: '0.85rem', marginTop: '0.75rem', fontWeight: 600 }}>Day 3 of 7</p>
         </div>
         <div className="glass-panel animate-fade" style={{ padding: '2rem', borderLeft: '6px solid var(--secondary-color)', animationDelay: '0.2s' }}>
            <h4 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>🥗 Plant Power</h4>
            <p className="text-muted" style={{ fontSize: '0.95rem', marginBottom: '1.5rem' }}>Log 15 distinct vegetable matrices this active week.</p>
            <div className="progress-bar-container" style={{ margin: 0, height: '10px' }}>
               <div className="progress-bar" style={{ width: '80%', background: 'var(--secondary-color)' }}></div>
            </div>
            <p style={{ textAlign: 'right', fontSize: '0.85rem', marginTop: '0.75rem', fontWeight: 600 }}>12 / 15 Veggies</p>
         </div>
      </div>

      <h3 style={{ marginBottom: '1.5rem', fontSize: '1.5rem' }}>Hall of Fame</h3>
      <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>
         <div className="animate-float" style={{ padding: '1.5rem', background: 'var(--glass-bg)', borderRadius: '50%', width: '100px', height: '100px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', border: '3px solid var(--primary-color)', boxShadow: '0 10px 25px rgba(101, 163, 13, 0.4)', textAlign: 'center' }}>
            <span style={{ fontSize: '2.5rem' }}>🎯</span>
         </div>
         <div className="animate-float" style={{ padding: '1.5rem', background: 'var(--glass-bg)', borderRadius: '50%', width: '100px', height: '100px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', border: '3px solid var(--secondary-color)', boxShadow: '0 10px 25px rgba(217, 119, 6, 0.4)', textAlign: 'center', animationDelay: '0.5s' }}>
            <span style={{ fontSize: '2.5rem' }}>🥑</span>
         </div>
         <div style={{ padding: '1.5rem', background: 'var(--bg-color-alt)', opacity: 0.5, borderRadius: '50%', width: '100px', height: '100px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', border: '3px dashed var(--text-muted)', textAlign: 'center' }}>
            <span style={{ fontSize: '1.5rem' }}>🔒</span>
         </div>
      </div>
    </section>
  );
};

export default Gamification;
