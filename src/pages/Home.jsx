import React from 'react';
import Hero from '../components/Hero';
import Dashboard from '../components/Dashboard';
import RecipeGrid from '../components/RecipeGrid';

const Home = () => {
  return (
    <>
      <Hero />
      <Dashboard />
      <RecipeGrid />
    </>
  );
};

export default Home;
