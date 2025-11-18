import { Model, DataTypes, Optional } from 'sequelize';
import sequelize from '../sequelize';
import { MealRecommendationAttributes, MealType, FoodItem } from '@/lib/types';
import User from './User';

interface MealRecommendationCreationAttributes extends Optional<MealRecommendationAttributes, 'id' | 'createdAt' | 'updatedAt'> {}

class MealRecommendation extends Model<MealRecommendationAttributes, MealRecommendationCreationAttributes> implements MealRecommendationAttributes {
  declare id: string;
  declare userId: string;
  declare date: Date;
  declare mealType: MealType;
  declare foodItems: FoodItem[];
  declare totalCalories: number;
  declare totalProtein: number;
  declare totalCarbs: number;
  declare totalFat: number;
  declare aiPrompt: string;
  declare aiResponse: string;
  declare readonly createdAt: Date;
  declare readonly updatedAt: Date;
}

MealRecommendation.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    userId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'users',
        key: 'id',
      },
      onDelete: 'CASCADE',
    },
    date: {
      type: DataTypes.DATEONLY,
      allowNull: false,
    },
    mealType: {
      type: DataTypes.ENUM(...Object.values(MealType)),
      allowNull: false,
    },
    foodItems: {
      type: DataTypes.JSON,
      allowNull: false,
      defaultValue: [],
    },
    totalCalories: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    totalProtein: {
      type: DataTypes.FLOAT,
      allowNull: false,
    },
    totalCarbs: {
      type: DataTypes.FLOAT,
      allowNull: false,
    },
    totalFat: {
      type: DataTypes.FLOAT,
      allowNull: false,
    },
    aiPrompt: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    aiResponse: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    createdAt: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    updatedAt: {
      type: DataTypes.DATE,
      allowNull: false,
    },
  },
  {
    sequelize,
    tableName: 'meal_recommendations',
    timestamps: true,
  }
);

// Associations
MealRecommendation.belongsTo(User, {
  foreignKey: 'userId',
  as: 'user',
});

User.hasMany(MealRecommendation, {
  foreignKey: 'userId',
  as: 'mealRecommendations',
});

export default MealRecommendation;
