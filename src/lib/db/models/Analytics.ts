import { DataTypes, Model, Optional } from 'sequelize';
import sequelize from '../sequelize';

interface AnalyticsAttributes {
  id: string;
  date: string;
  totalQuotesPublished: number;
  totalUsersActive: number;
  totalNotificationsSent: number;
  totalShares: number;
  createdAt?: Date;
  updatedAt?: Date;
}

interface AnalyticsCreationAttributes extends Optional<AnalyticsAttributes, 'id' | 'totalQuotesPublished' | 'totalUsersActive' | 'totalNotificationsSent' | 'totalShares' | 'createdAt' | 'updatedAt'> {}

class Analytics extends Model<AnalyticsAttributes, AnalyticsCreationAttributes> implements AnalyticsAttributes {
  public id!: string;
  public date!: string;
  public totalQuotesPublished!: number;
  public totalUsersActive!: number;
  public totalNotificationsSent!: number;
  public totalShares!: number;

  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

Analytics.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    date: {
      type: DataTypes.DATEONLY,
      allowNull: false,
      unique: true,
    },
    totalQuotesPublished: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
    },
    totalUsersActive: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
    },
    totalNotificationsSent: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
    },
    totalShares: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
    },
  },
  {
    sequelize,
    tableName: 'analytics',
    timestamps: true,
    indexes: [
      { fields: ['date'] },
    ],
  }
);

export default Analytics;
