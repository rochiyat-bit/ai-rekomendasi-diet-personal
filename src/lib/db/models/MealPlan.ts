import { Model, DataTypes, Optional } from 'sequelize';
import sequelize from '../sequelize';
import { MealPlanAttributes, WeekMealPlan } from '@/lib/types';
import User from './User';

interface MealPlanCreationAttributes extends Optional<MealPlanAttributes, 'id' | 'createdAt' | 'updatedAt'> {}

class MealPlan extends Model<MealPlanAttributes, MealPlanCreationAttributes> implements MealPlanAttributes {
  declare id: string;
  declare userId: string;
  declare weekStartDate: Date;
  declare planData: WeekMealPlan;
  declare isActive: boolean;
  declare readonly createdAt: Date;
  declare readonly updatedAt: Date;
}

MealPlan.init(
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
    weekStartDate: {
      type: DataTypes.DATEONLY,
      allowNull: false,
    },
    planData: {
      type: DataTypes.JSON,
      allowNull: false,
      defaultValue: {},
    },
    isActive: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: true,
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
    tableName: 'meal_plans',
    timestamps: true,
  }
);

// Associations
MealPlan.belongsTo(User, {
  foreignKey: 'userId',
  as: 'user',
});

User.hasMany(MealPlan, {
  foreignKey: 'userId',
  as: 'mealPlans',
});

export default MealPlan;
