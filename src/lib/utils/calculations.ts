import { Gender, ActivityLevel } from '../types';

/**
 * Calculate BMI (Body Mass Index)
 * Formula: weight (kg) / (height (m))²
 */
export function calculateBMI(weight: number, height: number): number {
  const heightInMeters = height / 100;
  const bmi = weight / (heightInMeters * heightInMeters);
  return Math.round(bmi * 10) / 10;
}

/**
 * Get BMI category
 */
export function getBMICategory(bmi: number): string {
  if (bmi < 18.5) return 'Underweight';
  if (bmi < 25) return 'Normal';
  if (bmi < 30) return 'Overweight';
  return 'Obese';
}

/**
 * Calculate BMR (Basal Metabolic Rate) using Mifflin-St Jeor Equation
 * Male: (10 × weight) + (6.25 × height) - (5 × age) + 5
 * Female: (10 × weight) + (6.25 × height) - (5 × age) - 161
 */
export function calculateBMR(
  weight: number,
  height: number,
  age: number,
  gender: Gender
): number {
  const baseCalculation = (10 * weight) + (6.25 * height) - (5 * age);

  if (gender === Gender.MALE) {
    return Math.round(baseCalculation + 5);
  } else {
    return Math.round(baseCalculation - 161);
  }
}

/**
 * Get activity level multiplier for TDEE calculation
 */
export function getActivityMultiplier(activityLevel: ActivityLevel): number {
  const multipliers = {
    [ActivityLevel.SEDENTARY]: 1.2,      // Little or no exercise
    [ActivityLevel.LIGHT]: 1.375,        // Exercise 1-3 times/week
    [ActivityLevel.MODERATE]: 1.55,      // Exercise 4-5 times/week
    [ActivityLevel.ACTIVE]: 1.725,       // Daily exercise or intense exercise 3-4 times/week
    [ActivityLevel.VERY_ACTIVE]: 1.9,    // Intense exercise 6-7 times/week
  };

  return multipliers[activityLevel];
}

/**
 * Calculate TDEE (Total Daily Energy Expenditure)
 * Formula: BMR × Activity Level Multiplier
 */
export function calculateTDEE(
  weight: number,
  height: number,
  age: number,
  gender: Gender,
  activityLevel: ActivityLevel
): number {
  const bmr = calculateBMR(weight, height, age, gender);
  const multiplier = getActivityMultiplier(activityLevel);
  return Math.round(bmr * multiplier);
}

/**
 * Calculate target calories based on diet goal
 */
export function calculateTargetCalories(
  tdee: number,
  dietGoal: 'lose_weight' | 'gain_weight' | 'maintain_health' | 'build_muscle'
): number {
  switch (dietGoal) {
    case 'lose_weight':
      return Math.round(tdee - 500); // 500 calorie deficit for ~0.5kg/week loss
    case 'gain_weight':
    case 'build_muscle':
      return Math.round(tdee + 500); // 500 calorie surplus for ~0.5kg/week gain
    case 'maintain_health':
    default:
      return tdee;
  }
}

/**
 * Calculate ideal weight range based on height
 * Using BMI range of 18.5 - 24.9 as healthy
 */
export function calculateIdealWeightRange(height: number): { min: number; max: number } {
  const heightInMeters = height / 100;
  const minWeight = 18.5 * (heightInMeters * heightInMeters);
  const maxWeight = 24.9 * (heightInMeters * heightInMeters);

  return {
    min: Math.round(minWeight * 10) / 10,
    max: Math.round(maxWeight * 10) / 10,
  };
}

/**
 * Calculate recommended macro distribution
 * Returns percentages for protein, carbs, and fat
 */
export function calculateMacroDistribution(dietGoal: string): {
  protein: number;
  carbs: number;
  fat: number;
} {
  switch (dietGoal) {
    case 'lose_weight':
      return { protein: 30, carbs: 40, fat: 30 }; // Higher protein for satiety
    case 'build_muscle':
      return { protein: 30, carbs: 45, fat: 25 }; // Higher protein and carbs
    case 'maintain_health':
    default:
      return { protein: 20, carbs: 50, fat: 30 }; // Balanced
  }
}

/**
 * Convert macro percentages to grams
 */
export function macroPercentagesToGrams(
  totalCalories: number,
  percentages: { protein: number; carbs: number; fat: number }
): {
  protein: number;
  carbs: number;
  fat: number;
} {
  // Calories per gram: Protein = 4, Carbs = 4, Fat = 9
  return {
    protein: Math.round((totalCalories * percentages.protein / 100) / 4),
    carbs: Math.round((totalCalories * percentages.carbs / 100) / 4),
    fat: Math.round((totalCalories * percentages.fat / 100) / 9),
  };
}

/**
 * Calculate calories from macros
 */
export function calculateCaloriesFromMacros(
  protein: number,
  carbs: number,
  fat: number
): number {
  return (protein * 4) + (carbs * 4) + (fat * 9);
}

/**
 * Get water intake recommendation (in liters)
 * Based on weight and activity level
 */
export function getWaterIntakeRecommendation(
  weight: number,
  activityLevel: ActivityLevel
): number {
  // Base: 30-35ml per kg of body weight
  let baseWater = weight * 0.033; // 33ml per kg

  // Add more for higher activity levels
  if (activityLevel === ActivityLevel.ACTIVE || activityLevel === ActivityLevel.VERY_ACTIVE) {
    baseWater += 0.5;
  }

  return Math.round(baseWater * 10) / 10;
}
