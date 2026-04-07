import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Home from './pages/Home';
import Login from './pages/Login';
import Lunch from './pages/Lunch';
import Analytics from './pages/Analytics';
import AIChat from './pages/AIChat';
import Gamification from './pages/Gamification';
import Community from './pages/Community';
import Profile from './pages/Profile';
import PredictiveAlerts from './components/PredictiveAlerts';

import './index.css';
import './styles/components.css';

// Phase 3-5 Skeleton Pages
const FoodLog = () => <div style={{padding:'2rem'}} className="animate-fade"><h2>Food Log</h2><p className="text-muted">Loading AI Snapshot Engine...</p></div>;
const MealPlan = () => <div style={{padding:'2rem'}} className="animate-fade"><h2>Meal Plan</h2><p className="text-muted">Syncing Calendar data...</p></div>;
const Recipes = () => <div style={{padding:'2rem'}} className="animate-fade"><h2>Recipes</h2><p className="text-muted">Fetching local database...</p></div>;

function App() {
  return (
    <AppProvider>
      <Router>
        <div className="dashboard-layout">
          <Sidebar />
          <div className="main-content">
            <Header />
            <main className="page-content">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/login" element={<Login />} />
                <Route path="/lunch" element={<Lunch />} />
                <Route path="/food-log" element={<FoodLog />} />
                <Route path="/meal-plan" element={<MealPlan />} />
                <Route path="/recipes" element={<Recipes />} />
                <Route path="/analytics" element={<Analytics />} />
                <Route path="/chat" element={<AIChat />} />
                <Route path="/gamification" element={<Gamification />} />
                <Route path="/community" element={<Community />} />
                <Route path="/profile" element={<Profile />} />
              </Routes>
            </main>
          </div>
        </div>
        <PredictiveAlerts />
      </Router>
    </AppProvider>
  );
}

export default App;
