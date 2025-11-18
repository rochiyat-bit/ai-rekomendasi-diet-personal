import { Food } from '../db/models';
import { FoodCategory, FoodCreationAttributes } from '../types';
import { Op } from 'sequelize';

/**
 * Create a new food item
 */
export async function createFood(data: FoodCreationAttributes): Promise<Food> {
  return await Food.create(data);
}

/**
 * Get food by ID
 */
export async function getFoodById(id: string): Promise<Food | null> {
  return await Food.findByPk(id);
}

/**
 * Get all foods with pagination and filters
 */
export async function getFoods(options?: {
  limit?: number;
  offset?: number;
  category?: FoodCategory;
  search?: string;
}): Promise<{ foods: Food[]; total: number }> {
  const where: any = {};

  if (options?.category) {
    where.category = options.category;
  }

  if (options?.search) {
    where.name = {
      [Op.iLike]: `%${options.search}%`,
    };
  }

  const { count, rows } = await Food.findAndCountAll({
    where,
    limit: options?.limit || 50,
    offset: options?.offset || 0,
    order: [['name', 'ASC']],
  });

  return {
    foods: rows,
    total: count,
  };
}

/**
 * Update food
 */
export async function updateFood(id: string, data: Partial<FoodCreationAttributes>): Promise<Food> {
  const food = await Food.findByPk(id);

  if (!food) {
    throw new Error('Food not found');
  }

  await food.update(data);
  return food;
}

/**
 * Delete food
 */
export async function deleteFood(id: string): Promise<boolean> {
  const food = await Food.findByPk(id);

  if (!food) {
    throw new Error('Food not found');
  }

  await food.destroy();
  return true;
}

/**
 * Search foods by name
 */
export async function searchFoods(query: string, limit: number = 10): Promise<Food[]> {
  return await Food.findAll({
    where: {
      name: {
        [Op.iLike]: `%${query}%`,
      },
    },
    limit,
    order: [['name', 'ASC']],
  });
}

/**
 * Get foods by category
 */
export async function getFoodsByCategory(category: FoodCategory): Promise<Food[]> {
  return await Food.findAll({
    where: { category },
    order: [['name', 'ASC']],
  });
}

/**
 * Get foods suitable for health condition
 */
export async function getFoodsForHealthCondition(condition: string): Promise<Food[]> {
  return await Food.findAll({
    where: {
      isHealthyFor: {
        [Op.contains]: [condition],
      },
    },
    order: [['name', 'ASC']],
  });
}

/**
 * Get foods without specific allergen
 */
export async function getFoodsWithoutAllergen(allergen: string): Promise<Food[]> {
  return await Food.findAll({
    where: {
      allergens: {
        [Op.not]: {
          [Op.contains]: [allergen],
        },
      },
    },
    order: [['name', 'ASC']],
  });
}

/**
 * Calculate nutrition for custom portion
 */
export function calculateNutritionForPortion(
  food: Food,
  portionGrams: number,
  servingSizeGrams: number = 100
): {
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  fiber: number;
} {
  const multiplier = portionGrams / servingSizeGrams;

  return {
    calories: Math.round(food.calories * multiplier * 10) / 10,
    protein: Math.round(food.protein * multiplier * 10) / 10,
    carbs: Math.round(food.carbs * multiplier * 10) / 10,
    fat: Math.round(food.fat * multiplier * 10) / 10,
    fiber: Math.round(food.fiber * multiplier * 10) / 10,
  };
}

/**
 * Bulk create foods
 */
export async function bulkCreateFoods(foods: FoodCreationAttributes[]): Promise<Food[]> {
  return await Food.bulkCreate(foods);
}
