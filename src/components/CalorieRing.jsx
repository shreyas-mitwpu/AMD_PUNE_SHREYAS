import React from 'react';
import { useAppContext } from '../context/AppContext';

const CalorieRing = () => {
  const { user } = useAppContext();
  const percentage = Math.round((user.consumedCalories / user.dailyCalories) * 100);

  return (
    <div className="glass-panel metric-card animate-fade">
      <h3>Calorie Balance</h3>
      <div className="progress-ring">
        <svg viewBox="0 0 36 36" className="circular-chart green">
          <path className="circle-bg"
            d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
          />
          <path className="circle"
            strokeDasharray={`${percentage}, 100`}
            d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
          />
          <text x="18" y="20.35" className="percentage">{percentage}%</text>
        </svg>
      </div>
      <p className="metric-detail">{user.consumedCalories} / {user.dailyCalories} kcal</p>
    </div>
  );
};

export default CalorieRing;
