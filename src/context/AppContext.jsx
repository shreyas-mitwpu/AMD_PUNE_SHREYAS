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

  return (
    <AppContext.Provider value={{ user, setUser }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => useContext(AppContext);
