import User from './User';
import HealthProfile from './HealthProfile';
import Food from './Food';
import MealRecommendation from './MealRecommendation';
import MealPlan from './MealPlan';
import WeightTracking from './WeightTracking';

// Export all models
export {
  User,
  HealthProfile,
  Food,
  MealRecommendation,
  MealPlan,
  WeightTracking,
};

// Database instance
export { default as sequelize } from '../sequelize';

// Initialize all models and associations
const models = {
  User,
  HealthProfile,
  Food,
  MealRecommendation,
  MealPlan,
  WeightTracking,
};

export default models;
