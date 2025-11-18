import { User, HealthProfile, MealRecommendation } from '../db/models';
import { generateDietRecommendation } from './aiService';
import { MealType, FoodItem } from '../types';

/**
 * Generate and save meal recommendation
 */
export async function createMealRecommendation(
  userId: string,
  mealType: MealType,
  date?: Date
): Promise<MealRecommendation> {
  try {
    // Fetch user and health profile
    const user = await User.findByPk(userId);
    if (!user) {
      throw new Error('User not found');
    }

    const healthProfile = await HealthProfile.findOne({ where: { userId } });
    if (!healthProfile) {
      throw new Error('Health profile not found. Please complete your health profile first.');
    }

    // Generate recommendation using AI
    const { recommendation, prompt, fullResponse } = await generateDietRecommendation({
      userProfile: user.toJSON(),
      healthProfile: healthProfile.toJSON(),
      mealType,
    });

    // Convert ingredients to food items
    const foodItems: FoodItem[] = recommendation.ingredients.map((ingredient) => ({
      name: ingredient.name,
      amount: ingredient.amount,
      unit: ingredient.unit,
      calories: 0, // Will be calculated proportionally
      protein: 0,
      carbs: 0,
      fat: 0,
      fiber: 0,
    }));

    // Create meal recommendation record
    const mealRecommendation = await MealRecommendation.create({
      userId,
      date: date || new Date(),
      mealType,
      foodItems,
      totalCalories: recommendation.nutrition.calories,
      totalProtein: recommendation.nutrition.protein,
      totalCarbs: recommendation.nutrition.carbs,
      totalFat: recommendation.nutrition.fat,
      aiPrompt: prompt,
      aiResponse: fullResponse,
    });

    return mealRecommendation;
  } catch (error) {
    console.error('Error creating meal recommendation:', error);
    throw error;
  }
}

/**
 * Get user's meal recommendations
 */
export async function getUserMealRecommendations(
  userId: string,
  options?: {
    limit?: number;
    offset?: number;
    mealType?: MealType;
    startDate?: Date;
    endDate?: Date;
  }
): Promise<{ recommendations: MealRecommendation[]; total: number }> {
  const where: any = { userId };

  if (options?.mealType) {
    where.mealType = options.mealType;
  }

  if (options?.startDate || options?.endDate) {
    where.date = {};
    if (options.startDate) {
      where.date.$gte = options.startDate;
    }
    if (options.endDate) {
      where.date.$lte = options.endDate;
    }
  }

  const { count, rows } = await MealRecommendation.findAndCountAll({
    where,
    limit: options?.limit || 20,
    offset: options?.offset || 0,
    order: [['date', 'DESC'], ['createdAt', 'DESC']],
  });

  return {
    recommendations: rows,
    total: count,
  };
}

/**
 * Get recommendation by ID
 */
export async function getRecommendationById(id: string): Promise<MealRecommendation | null> {
  return await MealRecommendation.findByPk(id, {
    include: [
      {
        model: User,
        as: 'user',
        attributes: ['id', 'name', 'email'],
      },
    ],
  });
}

/**
 * Delete recommendation
 */
export async function deleteRecommendation(id: string, userId: string): Promise<boolean> {
  const recommendation = await MealRecommendation.findByPk(id);

  if (!recommendation) {
    throw new Error('Recommendation not found');
  }

  if (recommendation.userId !== userId) {
    throw new Error('Unauthorized to delete this recommendation');
  }

  await recommendation.destroy();
  return true;
}

/**
 * Get daily nutrition summary
 */
export async function getDailyNutritionSummary(
  userId: string,
  date: Date
): Promise<{
  totalCalories: number;
  totalProtein: number;
  totalCarbs: number;
  totalFat: number;
  meals: MealRecommendation[];
}> {
  const meals = await MealRecommendation.findAll({
    where: {
      userId,
      date,
    },
    order: [['mealType', 'ASC']],
  });

  const summary = meals.reduce(
    (acc, meal) => ({
      totalCalories: acc.totalCalories + meal.totalCalories,
      totalProtein: acc.totalProtein + meal.totalProtein,
      totalCarbs: acc.totalCarbs + meal.totalCarbs,
      totalFat: acc.totalFat + meal.totalFat,
    }),
    {
      totalCalories: 0,
      totalProtein: 0,
      totalCarbs: 0,
      totalFat: 0,
    }
  );

  return {
    ...summary,
    meals,
  };
}
