import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import { indianFoodsDB } from '../data/foods';

const FoodLog = () => {
  const [activeTab, setActiveTab] = useState('camera');
  const [searchQuery, setSearchQuery] = useState('');
  const { addCalories, updateMacros } = useAppContext();

  const filteredFoods = indianFoodsDB.filter(f => 
    f.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleLogFood = (food) => {
    addCalories(food.calories);
    updateMacros({ protein: food.protein, carbs: food.carbs, fats: food.fats });
    alert(`Logged: ${food.name} (+${food.calories} kcal)`);
  };

  return (
    <section className="animate-slide page-transition">
      <h2 className="section-title">Food Log Hub</h2>
      
      <div className="glass-panel" style={{ padding: '2.5rem', marginBottom: '2rem' }}>
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', borderBottom: '1px solid var(--glass-border)', paddingBottom: '1rem', marginBottom: '2rem' }}>
          <button className={`btn-${activeTab === 'camera' ? 'primary' : 'secondary'}`} onClick={() => setActiveTab('camera')} aria-label="Camera tab">📸 Snap AI</button>
          <button className={`btn-${activeTab === 'search' ? 'primary' : 'secondary'}`} onClick={() => setActiveTab('search')} aria-label="Search tab">🔎 Search DB</button>
          <button className={`btn-${activeTab === 'barcode' ? 'primary' : 'secondary'}`} onClick={() => setActiveTab('barcode')} aria-label="Barcode tab">|||| Barcode</button>
        </div>

        {activeTab === 'camera' && (
          <div className="tab-content text-center animate-fade">
             <div style={{ height: '300px', background: 'var(--glass-bg)', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '2px dashed var(--primary-color)', marginBottom: '1.5rem', cursor: 'pointer' }}>
                <p className="text-muted" style={{ fontWeight: 600 }}>📷 Click to activate Gemini Vision Matrix</p>
             </div>
             <button className="btn-primary btn-large">Execute Scan</button>
          </div>
        )}

        {activeTab === 'search' && (
          <div className="tab-content animate-fade">
             <input 
                type="text" 
                placeholder="Search Indian database (e.g. Masala Dosa, Paneer Tikka)..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={{ width: '100%', padding: '1rem 1.5rem', borderRadius: '12px', border: '1px solid var(--glass-border)', background: 'var(--glass-bg)', fontSize: '1rem', marginBottom: '1rem', color: 'var(--text-color)' }} 
             />
             <div style={{ maxHeight: '200px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {searchQuery && filteredFoods.map(food => (
                  <div key={food.id} onClick={() => handleLogFood(food)} style={{ padding: '1rem', background: 'var(--glass-bg)', borderRadius: '8px', cursor: 'pointer', display: 'flex', justifyContent: 'space-between', border: '1px solid var(--glass-border)' }}>
                    <span>{food.name} <small className="text-muted">({food.category})</small></span>
                    <span style={{ color: 'var(--primary-color)', fontWeight: 700 }}>{food.calories} kcal</span>
                  </div>
                ))}
             </div>
             <p className="text-muted" style={{ paddingLeft: '0.5rem', marginTop: '1rem' }}>* Prices and ₹-based budget estimations available dynamically for standard datasets.</p>
          </div>
        )}

        {activeTab === 'barcode' && (
           <div className="tab-content text-center animate-fade" style={{ padding: '4rem 0' }}>
              <span style={{ fontSize: '3rem', display: 'block', marginBottom: '1rem' }}>📦</span>
              <p className="text-muted">Scanner Context API currently unverified or in restricted mode.</p>
           </div>
        )}
      </div>

      <div className="glass-panel" style={{ padding: '2.5rem' }}>
         <h3 style={{ marginBottom: '1rem', fontSize: '1.4rem' }}>Recent Logs Archive</h3>
         <div style={{ background: 'var(--glass-bg)', padding: '2rem', borderRadius: '12px', textAlign: 'center' }}>
           <p className="text-muted">No recent meals parsed today. Log a search result to begin!</p>
         </div>
      </div>
    </section>
  );
};

export default FoodLog;
