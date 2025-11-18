// Enums
export enum Gender {
  MALE = 'male',
  FEMALE = 'female',
}

export enum DietGoal {
  LOSE_WEIGHT = 'lose_weight',
  GAIN_WEIGHT = 'gain_weight',
  MAINTAIN_HEALTH = 'maintain_health',
  BUILD_MUSCLE = 'build_muscle',
}

export enum ActivityLevel {
  SEDENTARY = 'sedentary',
  LIGHT = 'light',
  MODERATE = 'moderate',
  ACTIVE = 'active',
  VERY_ACTIVE = 'very_active',
}

export enum MealType {
  BREAKFAST = 'breakfast',
  LUNCH = 'lunch',
  DINNER = 'dinner',
  SNACK = 'snack',
}

export enum FoodCategory {
  CARBOHYDRATE = 'carbohydrate',
  PROTEIN = 'protein',
  VEGETABLE = 'vegetable',
  FRUIT = 'fruit',
  DAIRY = 'dairy',
  FAT = 'fat',
  SNACK = 'snack',
  BEVERAGE = 'beverage',
}

// User Types
export interface UserAttributes {
  id: string;
  name: string;
  email: string;
  password: string;
  age: number;
  gender: Gender;
  height: number; // in cm
  weight: number; // in kg
  createdAt?: Date;
  updatedAt?: Date;
}

export interface UserCreationAttributes extends Omit<UserAttributes, 'id' | 'createdAt' | 'updatedAt'> {}

// Health Profile Types
export interface HealthProfileAttributes {
  id: string;
  userId: string;
  medicalConditions: string[]; // ['diabetes', 'hypertension', etc]
  allergies: string[]; // ['seafood', 'nuts', etc]
  dietPreferences: string[]; // ['vegetarian', 'halal', etc]
  dietGoal: DietGoal;
  activityLevel: ActivityLevel;
  bmi: number;
  dailyCalorieNeeds: number;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface HealthProfileCreationAttributes extends Omit<HealthProfileAttributes, 'id' | 'bmi' | 'dailyCalorieNeeds' | 'createdAt' | 'updatedAt'> {
  bmi?: number;
  dailyCalorieNeeds?: number;
}

// Food Types
export interface NutritionInfo {
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  fiber: number;
}

export interface FoodAttributes {
  id: string;
  name: string;
  category: FoodCategory;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  fiber: number;
  servingSize: string;
  allergens: string[];
  isHealthyFor: string[]; // kondisi kesehatan yang cocok
  createdAt?: Date;
  updatedAt?: Date;
}

export interface FoodCreationAttributes extends Omit<FoodAttributes, 'id' | 'createdAt' | 'updatedAt'> {}

// Meal Recommendation Types
export interface FoodItem {
  foodId?: string;
  name: string;
  amount: string;
  unit: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  fiber?: number;
}

export interface MealRecommendationAttributes {
  id: string;
  userId: string;
  date: Date;
  mealType: MealType;
  foodItems: FoodItem[];
  totalCalories: number;
  totalProtein: number;
  totalCarbs: number;
  totalFat: number;
  aiPrompt: string;
  aiResponse: string;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface MealRecommendationCreationAttributes extends Omit<MealRecommendationAttributes, 'id' | 'createdAt' | 'updatedAt'> {}

// Meal Plan Types
export interface DayMealPlan {
  breakfast?: MealRecommendationAttributes;
  lunch?: MealRecommendationAttributes;
  dinner?: MealRecommendationAttributes;
  snacks?: MealRecommendationAttributes[];
}

export interface WeekMealPlan {
  monday?: DayMealPlan;
  tuesday?: DayMealPlan;
  wednesday?: DayMealPlan;
  thursday?: DayMealPlan;
  friday?: DayMealPlan;
  saturday?: DayMealPlan;
  sunday?: DayMealPlan;
}

export interface MealPlanAttributes {
  id: string;
  userId: string;
  weekStartDate: Date;
  planData: WeekMealPlan;
  isActive: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface MealPlanCreationAttributes extends Omit<MealPlanAttributes, 'id' | 'createdAt' | 'updatedAt'> {}

// Weight Tracking Types
export interface WeightTrackingAttributes {
  id: string;
  userId: string;
  weight: number;
  bmi: number;
  recordDate: Date;
  notes?: string;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface WeightTrackingCreationAttributes extends Omit<WeightTrackingAttributes, 'id' | 'bmi' | 'createdAt' | 'updatedAt'> {
  bmi?: number;
}

// API Response Types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

// AI Service Types
export interface AIRecommendationParams {
  userProfile: UserAttributes;
  healthProfile: HealthProfileAttributes;
  mealType: MealType;
  avoidFoods?: string[];
  targetCalories?: number;
}

export interface AIRecommendationResponse {
  menuName: string;
  description: string;
  ingredients: {
    name: string;
    amount: string;
    unit: string;
  }[];
  nutrition: NutritionInfo;
  instructions: string[];
  portionSize: string;
  alternatives: string[];
  healthBenefits: string[];
  warnings?: string[];
}
