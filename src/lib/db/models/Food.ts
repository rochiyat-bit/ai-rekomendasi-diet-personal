import { Model, DataTypes, Optional } from 'sequelize';
import sequelize from '../sequelize';
import { FoodAttributes, FoodCategory } from '@/lib/types';

interface FoodCreationAttributes extends Optional<FoodAttributes, 'id' | 'createdAt' | 'updatedAt'> {}

class Food extends Model<FoodAttributes, FoodCreationAttributes> implements FoodAttributes {
  declare id: string;
  declare name: string;
  declare category: FoodCategory;
  declare calories: number;
  declare protein: number;
  declare carbs: number;
  declare fat: number;
  declare fiber: number;
  declare servingSize: string;
  declare allergens: string[];
  declare isHealthyFor: string[];
  declare readonly createdAt: Date;
  declare readonly updatedAt: Date;
}

Food.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    category: {
      type: DataTypes.ENUM(...Object.values(FoodCategory)),
      allowNull: false,
    },
    calories: {
      type: DataTypes.FLOAT,
      allowNull: false,
      validate: {
        min: 0,
      },
    },
    protein: {
      type: DataTypes.FLOAT,
      allowNull: false,
      validate: {
        min: 0,
      },
    },
    carbs: {
      type: DataTypes.FLOAT,
      allowNull: false,
      validate: {
        min: 0,
      },
    },
    fat: {
      type: DataTypes.FLOAT,
      allowNull: false,
      validate: {
        min: 0,
      },
    },
    fiber: {
      type: DataTypes.FLOAT,
      allowNull: false,
      validate: {
        min: 0,
      },
    },
    servingSize: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    allergens: {
      type: DataTypes.JSON,
      allowNull: false,
      defaultValue: [],
    },
    isHealthyFor: {
      type: DataTypes.JSON,
      allowNull: false,
      defaultValue: [],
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
    tableName: 'foods',
    timestamps: true,
  }
);

export default Food;
