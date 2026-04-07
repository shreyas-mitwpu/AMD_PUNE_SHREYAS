import React from 'react';

const Lunch = () => {
  return (
    <section className="lunch-section animate-slide">
      <div className="section-header">
        <h2 className="section-title">Lunch Assistant</h2>
      </div>
      <div className="lunch-grid">
        <div className="glass-panel text-center">
          <h3>Snap & Score</h3>
          <p className="text-muted">Upload your lunch to instantly calculate macros and health scores.</p>
          <button className="btn-primary" aria-label="Upload lunch photo">Upload Photo</button>
        </div>
        <div className="glass-panel text-center">
          <h3>Smart Swap Map</h3>
          <p className="text-muted">Find healthy verified lunch options near your current location.</p>
          <button className="btn-secondary" aria-label="Search nearby healthy food">Local Heatmap</button>
        </div>
      </div>
    </section>
  );
};

export default Lunch;
