/**
 * Advanced Native Math Engine for calculating BMR & TDEE
 */

export const calculateBMR = (weightKg, heightCm, ageYears, gender) => {
  // Mifflin-St Jeor Equation
  if (gender === 'male') {
    return 10 * weightKg + 6.25 * heightCm - 5 * ageYears + 5;
  }
  return 10 * weightKg + 6.25 * heightCm - 5 * ageYears - 161;
};

export const calculateTDEE = (bmr, activityLevel) => {
  const multipliers = {
    sedentary: 1.2,
    light: 1.375,
    moderate: 1.55,
    active: 1.725,
    athlete: 1.9
  };
  return bmr * (multipliers[activityLevel] || 1.2);
};

export const generateMacroSplit = (tdee, goal) => {
  let proteinRatio, fatRatio, carbRatio;
  
  if (goal === 'Muscle Gain') {
    proteinRatio = 0.30;
    fatRatio = 0.25;
    carbRatio = 0.45;
  } else if (goal === 'Weight Loss') {
    proteinRatio = 0.40;
    fatRatio = 0.30;
    carbRatio = 0.30;
  } else {
    // Maintenance
    proteinRatio = 0.25;
    fatRatio = 0.30;
    carbRatio = 0.45;
  }

  return {
    protein: Math.round((tdee * proteinRatio) / 4), // 4 kcal per gram of protein
    fats: Math.round((tdee * fatRatio) / 9),        // 9 kcal per gram of fat
    carbs: Math.round((tdee * carbRatio) / 4)       // 4 kcal per gram of carbs
  };
};
