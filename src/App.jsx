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
import FoodLog from './pages/FoodLog';
import MealPlan from './pages/MealPlan';
import Recipes from './pages/Recipes';
import PredictiveAlerts from './components/PredictiveAlerts';

import './index.css';
import './styles/components.css';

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
