import React from 'react';
import { useAppContext } from '../context/AppContext';

const Profile = () => {
  const { user } = useAppContext();

  return (
    <section className="animate-slide">
      <h2 className="section-title">User Architecture & Settings</h2>
      
      <div className="glass-panel" style={{ display: 'flex', alignItems: 'center', gap: '2.5rem', padding: '2.5rem', marginBottom: '3rem', border: '1px solid var(--glass-border)' }}>
         <div className="avatar" style={{ width: '120px', height: '120px', fontSize: '3.5rem', boxShadow: 'var(--glass-shadow)' }}>{user.name.charAt(0)}</div>
         <div>
            <h3 style={{ fontSize: '2.2rem', marginBottom: '0.5rem' }}>{user.name}</h3>
            <p className="text-muted" style={{ fontSize: '1.1rem' }}>Primary Objective Model: <strong style={{ color: 'var(--primary-color)' }}>{user.goal}</strong></p>
         </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2.5rem' }}>
         <div className="glass-panel" style={{ padding: '2.5rem' }}>
            <h3 style={{ marginBottom: '2rem', borderBottom: '2px solid var(--glass-border)', paddingBottom: '0.75rem', fontSize: '1.4rem' }}>Dietary Strictures</h3>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
               <li><label style={{ display: 'flex', alignItems: 'center', gap: '1rem', cursor: 'pointer', fontSize: '1.1rem' }}><input type="checkbox" defaultChecked style={{ transform: 'scale(1.2)' }} /> Vegetarian Context</label></li>
               <li><label style={{ display: 'flex', alignItems: 'center', gap: '1rem', cursor: 'pointer', fontSize: '1.1rem' }}><input type="checkbox" style={{ transform: 'scale(1.2)' }} /> Vegan Protocol</label></li>
               <li><label style={{ display: 'flex', alignItems: 'center', gap: '1rem', cursor: 'pointer', fontSize: '1.1rem' }}><input type="checkbox" style={{ transform: 'scale(1.2)' }} /> Keto / Low-Carb Matrix</label></li>
               <li><label style={{ display: 'flex', alignItems: 'center', gap: '1rem', cursor: 'pointer', fontSize: '1.1rem' }}><input type="checkbox" defaultChecked style={{ transform: 'scale(1.2)' }} /> Protein Density Requirement</label></li>
            </ul>
         </div>

         <div className="glass-panel" style={{ padding: '2.5rem' }}>
            <h3 style={{ marginBottom: '2rem', borderBottom: '2px solid var(--glass-border)', paddingBottom: '0.75rem', fontSize: '1.4rem' }}>API Integrations & Health</h3>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem 0', borderBottom: '1px dashed var(--glass-border)' }}>
               <span style={{ fontSize: '1.1rem', fontWeight: 600 }}>Apple Health Sync</span>
               <button className="btn-secondary" style={{ padding: '0.5rem 1rem' }}>Connected</button>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem 0' }}>
               <span style={{ fontSize: '1.1rem', fontWeight: 600 }}>Google Fit Matrix</span>
               <button className="btn-primary" style={{ padding: '0.5rem 1rem' }}>Bridge API</button>
            </div>
            
            <h4 style={{ marginTop: '2.5rem', marginBottom: '1rem', color: '#ef4444', fontSize: '1.2rem' }}>Medical Overrides & Deficiency Checks</h4>
            <input type="text" placeholder="E.g. Lactose Intolerance, Diabetes, Hypertension..." style={{ width: '100%', padding: '1rem', borderRadius: '8px', border: '1px solid #ef4444', background: 'rgba(239, 68, 68, 0.05)', color: 'var(--text-color)', fontSize: '1rem' }} aria-label="Input medical conditions" />
         </div>
      </div>
    </section>
  );
};

export default Profile;
