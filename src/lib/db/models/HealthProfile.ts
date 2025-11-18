import { Model, DataTypes, Optional } from 'sequelize';
import sequelize from '../sequelize';
import { HealthProfileAttributes, DietGoal, ActivityLevel } from '@/lib/types';
import User from './User';

interface HealthProfileCreationAttributes extends Optional<HealthProfileAttributes, 'id' | 'bmi' | 'dailyCalorieNeeds' | 'createdAt' | 'updatedAt'> {}

class HealthProfile extends Model<HealthProfileAttributes, HealthProfileCreationAttributes> implements HealthProfileAttributes {
  declare id: string;
  declare userId: string;
  declare medicalConditions: string[];
  declare allergies: string[];
  declare dietPreferences: string[];
  declare dietGoal: DietGoal;
  declare activityLevel: ActivityLevel;
  declare bmi: number;
  declare dailyCalorieNeeds: number;
  declare readonly createdAt: Date;
  declare readonly updatedAt: Date;
}

HealthProfile.init(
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
    medicalConditions: {
      type: DataTypes.JSON,
      allowNull: false,
      defaultValue: [],
    },
    allergies: {
      type: DataTypes.JSON,
      allowNull: false,
      defaultValue: [],
    },
    dietPreferences: {
      type: DataTypes.JSON,
      allowNull: false,
      defaultValue: [],
    },
    dietGoal: {
      type: DataTypes.ENUM(...Object.values(DietGoal)),
      allowNull: false,
    },
    activityLevel: {
      type: DataTypes.ENUM(...Object.values(ActivityLevel)),
      allowNull: false,
    },
    bmi: {
      type: DataTypes.FLOAT,
      allowNull: false,
    },
    dailyCalorieNeeds: {
      type: DataTypes.INTEGER,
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
    tableName: 'health_profiles',
    timestamps: true,
  }
);

// Associations
HealthProfile.belongsTo(User, {
  foreignKey: 'userId',
  as: 'user',
});

User.hasOne(HealthProfile, {
  foreignKey: 'userId',
  as: 'healthProfile',
});

export default HealthProfile;
