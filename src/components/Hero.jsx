import React from 'react';

const Hero = () => {
  return (
    <section className="hero-section">
      <div className="hero-content animate-fade">
        <h1 className="hero-title">Fuel Your Body, <br/><span className="text-gradient">Elevate Your Life</span></h1>
        <p className="hero-subtitle">Premium nutrition tracking and healthy recipe discovery tailored to your unique goals.</p>
        <div className="hero-cta">
          <button className="btn-primary btn-large" aria-label="Start tracking your nutrition">Start Tracking</button>
          <button className="btn-secondary btn-large" aria-label="Explore healthy recipes">Explore Recipes</button>
        </div>
      </div>
      <div className="hero-visual">
        <div className="glass-panel stats-card animate-float">
          <div className="stats-icon">🔥</div>
          <div className="stats-info">
            <span className="stats-value">2,450</span>
            <span className="stats-label">kcal burned</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
