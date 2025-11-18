import { z } from 'zod';
import { Gender, DietGoal, ActivityLevel, MealType, FoodCategory } from '../types';

// User Schemas
export const userRegistrationSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
  age: z.number().min(1, 'Age must be at least 1').max(150, 'Age must be less than 150'),
  gender: z.nativeEnum(Gender),
  height: z.number().min(50, 'Height must be at least 50cm').max(300, 'Height must be less than 300cm'),
  weight: z.number().min(20, 'Weight must be at least 20kg').max(500, 'Weight must be less than 500kg'),
});

export const userLoginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(1, 'Password is required'),
});

export const userUpdateSchema = z.object({
  name: z.string().min(2).optional(),
  age: z.number().min(1).max(150).optional(),
  height: z.number().min(50).max(300).optional(),
  weight: z.number().min(20).max(500).optional(),
});

// Health Profile Schemas
export const healthProfileSchema = z.object({
  userId: z.string().uuid(),
  medicalConditions: z.array(z.string()).default([]),
  allergies: z.array(z.string()).default([]),
  dietPreferences: z.array(z.string()).default([]),
  dietGoal: z.nativeEnum(DietGoal),
  activityLevel: z.nativeEnum(ActivityLevel),
});

export const healthProfileUpdateSchema = z.object({
  medicalConditions: z.array(z.string()).optional(),
  allergies: z.array(z.string()).optional(),
  dietPreferences: z.array(z.string()).optional(),
  dietGoal: z.nativeEnum(DietGoal).optional(),
  activityLevel: z.nativeEnum(ActivityLevel).optional(),
});

// Food Schemas
export const foodSchema = z.object({
  name: z.string().min(1, 'Food name is required'),
  category: z.nativeEnum(FoodCategory),
  calories: z.number().min(0, 'Calories cannot be negative'),
  protein: z.number().min(0, 'Protein cannot be negative'),
  carbs: z.number().min(0, 'Carbs cannot be negative'),
  fat: z.number().min(0, 'Fat cannot be negative'),
  fiber: z.number().min(0, 'Fiber cannot be negative'),
  servingSize: z.string().min(1, 'Serving size is required'),
  allergens: z.array(z.string()).default([]),
  isHealthyFor: z.array(z.string()).default([]),
});

export const foodUpdateSchema = foodSchema.partial();

// Meal Recommendation Schemas
export const mealRecommendationRequestSchema = z.object({
  userId: z.string().uuid(),
  mealType: z.nativeEnum(MealType),
  date: z.string().or(z.date()).optional(),
});

// Weight Tracking Schemas
export const weightTrackingSchema = z.object({
  userId: z.string().uuid(),
  weight: z.number().min(20).max(500),
  recordDate: z.string().or(z.date()),
  notes: z.string().optional(),
});

// Meal Plan Schemas
export const mealPlanSchema = z.object({
  userId: z.string().uuid(),
  weekStartDate: z.string().or(z.date()),
  planData: z.any(), // JSON data
});

// Helper validation functions
export function validateEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

export function validatePassword(password: string): {
  isValid: boolean;
  errors: string[];
} {
  const errors: string[] = [];

  if (password.length < 8) {
    errors.push('Password must be at least 8 characters long');
  }
  if (!/[A-Z]/.test(password)) {
    errors.push('Password must contain at least one uppercase letter');
  }
  if (!/[a-z]/.test(password)) {
    errors.push('Password must contain at least one lowercase letter');
  }
  if (!/[0-9]/.test(password)) {
    errors.push('Password must contain at least one number');
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
}

export function sanitizeString(input: string): string {
  return input.trim().replace(/[<>]/g, '');
}

export function validateUUID(uuid: string): boolean {
  const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
  return uuidRegex.test(uuid);
}
