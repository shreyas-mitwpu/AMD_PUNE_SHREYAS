import React, { createContext, useContext, useState } from 'react';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [user, setUser] = useState({
    name: "Aarav",
    goal: "Muscle Gain",
    dailyCalories: 2600,
    consumedCalories: 1850,
    macros: { protein: 120, carbs: 180, fats: 55 },
    waterIntake: 2.0
  });

  const addCalories = (amount) => {
    setUser(prev => ({
      ...prev,
      consumedCalories: prev.consumedCalories + amount
    }));
  };

  const addWater = (amountLiters) => {
    setUser(prev => ({
      ...prev,
      waterIntake: parseFloat((prev.waterIntake + amountLiters).toFixed(1))
    }));
  };

  const updateMacros = (newMacros) => {
    setUser(prev => ({
      ...prev,
      macros: {
        protein: prev.macros.protein + (newMacros.protein || 0),
        carbs: prev.macros.carbs + (newMacros.carbs || 0),
        fats: prev.macros.fats + (newMacros.fats || 0),
      }
    }));
  };

  return (
    <AppContext.Provider value={{ user, setUser, addCalories, addWater, updateMacros }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => useContext(AppContext);
