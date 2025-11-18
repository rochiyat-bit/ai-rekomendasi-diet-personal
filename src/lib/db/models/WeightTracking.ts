import { Model, DataTypes, Optional } from 'sequelize';
import sequelize from '../sequelize';
import { WeightTrackingAttributes } from '@/lib/types';
import User from './User';

interface WeightTrackingCreationAttributes extends Optional<WeightTrackingAttributes, 'id' | 'bmi' | 'notes' | 'createdAt' | 'updatedAt'> {}

class WeightTracking extends Model<WeightTrackingAttributes, WeightTrackingCreationAttributes> implements WeightTrackingAttributes {
  declare id: string;
  declare userId: string;
  declare weight: number;
  declare bmi: number;
  declare recordDate: Date;
  declare notes?: string;
  declare readonly createdAt: Date;
  declare readonly updatedAt: Date;
}

WeightTracking.init(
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
    weight: {
      type: DataTypes.FLOAT,
      allowNull: false,
      validate: {
        min: 20,
        max: 500,
      },
    },
    bmi: {
      type: DataTypes.FLOAT,
      allowNull: false,
    },
    recordDate: {
      type: DataTypes.DATEONLY,
      allowNull: false,
    },
    notes: {
      type: DataTypes.TEXT,
      allowNull: true,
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
    tableName: 'weight_trackings',
    timestamps: true,
  }
);

// Associations
WeightTracking.belongsTo(User, {
  foreignKey: 'userId',
  as: 'user',
});

User.hasMany(WeightTracking, {
  foreignKey: 'userId',
  as: 'weightTrackings',
});

export default WeightTracking;
