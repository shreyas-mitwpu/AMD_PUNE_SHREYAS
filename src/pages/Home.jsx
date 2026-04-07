import React from 'react';
import Hero from '../components/Hero';
import Dashboard from '../components/Dashboard';
import RecipeGrid from '../components/RecipeGrid';

const Home = () => {
  return (
    <div className="page-transition">
      <div className="stagger-1">
        <Hero />
      </div>
      <div className="stagger-2">
        <Dashboard />
      </div>
      <div className="stagger-3">
        <RecipeGrid />
      </div>
    </div>
  );
};

export default Home;
