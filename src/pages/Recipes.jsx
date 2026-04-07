import React, { useState } from 'react';

const Recipes = () => {
  const [filter, setFilter] = useState('all');

  const recipes = [
    { title: "Masala Oats", time: "10 min", type: "quick", img: "🥣", cals: "220 kcal" },
    { title: "Baked Salmon", time: "25 min", type: "high-protein", img: "🐟", cals: "450 kcal" },
    { title: "Sprout Salad", time: "5 min", type: "quick", img: "🥗", cals: "150 kcal" },
    { title: "Dal Tadka", time: "30 min", type: "high-protein", img: "🍲", cals: "320 kcal" },
    { title: "Besan Chilla", time: "15 min", type: "quick", img: "🥞", cals: "180 kcal" },
    { title: "Chicken Tikka Base", time: "40 min", type: "high-protein", img: "🍗", cals: "380 kcal" }
  ];

  const filtered = filter === 'all' ? recipes : recipes.filter(r => r.type === filter);

  return (
    <section className="animate-slide">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2.5rem', flexWrap: 'wrap', gap: '1rem' }}>
        <h2 className="section-title" style={{ marginBottom: 0 }}>Recipe Discovery</h2>
        <div style={{ display: 'flex', gap: '0.5rem', background: 'var(--glass-bg)', padding: '0.5rem', borderRadius: '12px' }}>
          <button className={`btn-${filter === 'all' ? 'primary' : 'secondary'}`} style={{ border: 'none' }} onClick={() => setFilter('all')}>All Selection</button>
          <button className={`btn-${filter === 'quick' ? 'primary' : 'secondary'}`} style={{ border: 'none' }} onClick={() => setFilter('quick')}>&lt; 15 Mins</button>
          <button className={`btn-${filter === 'high-protein' ? 'primary' : 'secondary'}`} style={{ border: 'none' }} onClick={() => setFilter('high-protein')}>High Protein</button>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '2rem' }}>
        {filtered.map((item, idx) => (
          <div key={idx} className="glass-panel recipe-card animate-fade" style={{ animationDelay: `${0.1 * idx}s`, padding: 0, overflow: 'hidden', cursor: 'pointer' }}>
             <div style={{ height: '180px', background: 'var(--glass-bg)', display: 'flex', justifyContent: 'center', alignItems: 'center', fontSize: '5rem', borderBottom: '1px solid var(--glass-border)' }}>
               {item.img}
             </div>
             <div style={{ padding: '1.5rem' }}>
               <h3 style={{ marginBottom: '1rem', fontSize: '1.2rem' }}>{item.title}</h3>
               <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-muted)', fontSize: '0.95rem', fontWeight: 600 }}>
                 <span>⏱ {item.time}</span>
                 <span style={{ color: 'var(--secondary-color)' }}>🔥 {item.cals}</span>
               </div>
             </div>
          </div>
        ))}
      </div>
      
    </section>
  );
};

export default Recipes;
