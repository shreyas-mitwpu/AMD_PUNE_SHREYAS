import React, { useState } from 'react';

const MealPlan = () => {
  const [budget, setBudget] = useState(1500);
  const [isStudentMode, setIsStudentMode] = useState(false);
  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

  return (
    <section className="animate-slide">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
        <h2 className="section-title" style={{ marginBottom: 0 }}>Weekly Meal Plan</h2>
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', flexWrap: 'wrap' }}>
           <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer', background: 'var(--glass-bg)', padding: '0.5rem 1rem', borderRadius: '8px' }}>
             <input type="checkbox" checked={isStudentMode} onChange={(e) => setIsStudentMode(e.target.checked)} />
             <span style={{ fontWeight: 600 }}>Hostel/Student Mode</span>
           </label>
           <button className="btn-primary">Generate Grocery List 🛒</button>
        </div>
      </div>

      <div className="glass-panel" style={{ padding: '2rem', marginBottom: '2rem' }}>
         <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', flexWrap: 'wrap' }}>
            <span style={{ fontWeight: 600, fontSize: '1.1rem' }}>Weekly Budget Filter (₹):</span>
            <input type="range" min="500" max="5000" value={budget} onChange={e => setBudget(Number(e.target.value))} style={{ flex: 1, minWidth: '200px' }} />
            <span style={{ fontWeight: 800, color: 'var(--primary-color)', fontSize: '1.5rem' }}>₹{budget}</span>
         </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
        {days.map((day, idx) => (
          <div key={day} className="glass-panel animate-fade" style={{ animationDelay: `${0.1 * idx}s`, padding: '1.5rem' }}>
            <h3 style={{ borderBottom: '2px solid var(--secondary-color)', paddingBottom: '0.75rem', marginBottom: '1.5rem' }}>{day}</h3>
            
            <div style={{ minHeight: '60px', background: 'var(--glass-bg)', borderRadius: '12px', padding: '1rem', marginBottom: '1rem', border: '1px solid var(--glass-border)', cursor: 'pointer' }}>
              <span className="text-muted" style={{ fontSize: '0.85rem', display: 'block', marginBottom: '0.5rem', fontWeight: 600 }}>Breakfast</span>
              <span style={{ fontSize: '1.1rem' }}>{isStudentMode ? 'Poha & Chai (₹40)' : 'Oats with Fruit (₹65)'}</span>
            </div>
            
            <div style={{ minHeight: '60px', background: 'var(--glass-bg)', borderRadius: '12px', padding: '1rem', marginBottom: '1rem', border: '1px solid var(--glass-border)', cursor: 'pointer' }}>
              <span className="text-muted" style={{ fontSize: '0.85rem', display: 'block', marginBottom: '0.5rem', fontWeight: 600 }}>Lunch</span>
              <span style={{ fontSize: '1.1rem' }}>{isStudentMode ? 'Mess Thali (₹80)' : 'Paneer Salad Bowl (₹180)'}</span>
            </div>

            <div style={{ minHeight: '60px', background: 'var(--glass-bg)', borderRadius: '12px', padding: '1rem', border: '1px solid var(--glass-border)', cursor: 'pointer' }}>
              <span className="text-muted" style={{ fontSize: '0.85rem', display: 'block', marginBottom: '0.5rem', fontWeight: 600 }}>Dinner</span>
              <span style={{ fontSize: '1.1rem' }}>{isStudentMode ? 'Maggi & Eggs (₹50)' : 'Grilled Chicken & Rice (₹220)'}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default MealPlan;
