import { DataTypes, Model, Optional } from 'sequelize';
import sequelize from '../sequelize';

interface NotificationLogAttributes {
  id: string;
  quoteId: string;
  sentAt: Date;
  totalSent: number;
  successCount: number;
  failedCount: number;
  status: 'pending' | 'processing' | 'completed' | 'failed';
  errorMessage?: string;
  createdAt?: Date;
  updatedAt?: Date;
}

interface NotificationLogCreationAttributes extends Optional<NotificationLogAttributes, 'id' | 'totalSent' | 'successCount' | 'failedCount' | 'errorMessage' | 'createdAt' | 'updatedAt'> {}

class NotificationLog extends Model<NotificationLogAttributes, NotificationLogCreationAttributes> implements NotificationLogAttributes {
  public id!: string;
  public quoteId!: string;
  public sentAt!: Date;
  public totalSent!: number;
  public successCount!: number;
  public failedCount!: number;
  public status!: 'pending' | 'processing' | 'completed' | 'failed';
  public errorMessage?: string;

  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

NotificationLog.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    quoteId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'quotes',
        key: 'id',
      },
    },
    sentAt: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    totalSent: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
    },
    successCount: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
    },
    failedCount: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
    },
    status: {
      type: DataTypes.ENUM('pending', 'processing', 'completed', 'failed'),
      defaultValue: 'pending',
    },
    errorMessage: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
  },
  {
    sequelize,
    tableName: 'notification_logs',
    timestamps: true,
    indexes: [
      { fields: ['quoteId'] },
      { fields: ['status'] },
      { fields: ['sentAt'] },
    ],
  }
);

export default NotificationLog;
