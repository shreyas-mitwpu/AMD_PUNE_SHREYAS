import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Dashboard from './components/Dashboard';
import RecipeGrid from './components/RecipeGrid';
import './index.css';
import './styles/components.css';

function App() {
  return (
    <div className="app-container">
      <Navbar />
      <main>
        <Hero />
        <Dashboard />
        <RecipeGrid />
      </main>
    </div>
  );
}

export default App;
