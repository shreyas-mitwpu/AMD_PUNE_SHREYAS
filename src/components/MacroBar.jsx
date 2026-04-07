import React from 'react';
import { useAppContext } from '../context/AppContext';

const MacroBar = () => {
  const { user } = useAppContext();
  const { macros } = user;
  
  // Extrapolated targets for mock baseline capabilities
  const targets = { protein: 150, carbs: 220, fats: 70 };

  const calculateWidth = (current, target) => `${Math.min((current / target) * 100, 100)}%`;

  return (
    <div className="glass-panel metric-card animate-fade" style={{ animationDelay: '0.1s' }}>
      <h3>Macro Breakdown</h3>
      <div className="macro-container" style={{ width: '100%', textAlign: 'left', marginTop: '1rem' }}>
        
        <div className="macro-item" style={{ marginBottom: '1.25rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', fontWeight: 600 }}>
            <span>Protein</span>
            <span className="text-muted">{macros.protein}g / {targets.protein}g</span>
          </div>
          <div className="progress-bar-container" style={{ margin: 0, height: '8px' }}>
            <div className="progress-bar" style={{ width: calculateWidth(macros.protein, targets.protein), background: '#ef4444' }}></div>
          </div>
        </div>

        <div className="macro-item" style={{ marginBottom: '1.25rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', fontWeight: 600 }}>
            <span>Carbs</span>
            <span className="text-muted">{macros.carbs}g / {targets.carbs}g</span>
          </div>
          <div className="progress-bar-container" style={{ margin: 0, height: '8px' }}>
            <div className="progress-bar" style={{ width: calculateWidth(macros.carbs, targets.carbs), background: '#3b82f6' }}></div>
          </div>
        </div>

        <div className="macro-item">
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', fontWeight: 600 }}>
            <span>Fats</span>
            <span className="text-muted">{macros.fats}g / {targets.fats}g</span>
          </div>
          <div className="progress-bar-container" style={{ margin: 0, height: '8px' }}>
            <div className="progress-bar" style={{ width: calculateWidth(macros.fats, targets.fats), background: '#eab308' }}></div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default MacroBar;
