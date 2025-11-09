import { DataTypes, Model, Optional } from 'sequelize';
import sequelize from '../sequelize';

interface FCMTokenAttributes {
  id: string;
  deviceId: string;
  fcmToken: string;
  platform: 'android' | 'ios';
  appVersion?: string;
  isActive: boolean;
  lastActiveAt?: Date;
  createdAt?: Date;
  updatedAt?: Date;
}

interface FCMTokenCreationAttributes extends Optional<FCMTokenAttributes, 'id' | 'appVersion' | 'isActive' | 'lastActiveAt' | 'createdAt' | 'updatedAt'> {}

class FCMToken extends Model<FCMTokenAttributes, FCMTokenCreationAttributes> implements FCMTokenAttributes {
  public id!: string;
  public deviceId!: string;
  public fcmToken!: string;
  public platform!: 'android' | 'ios';
  public appVersion?: string;
  public isActive!: boolean;
  public lastActiveAt?: Date;

  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

FCMToken.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    deviceId: {
      type: DataTypes.STRING(255),
      allowNull: false,
      unique: true,
    },
    fcmToken: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    platform: {
      type: DataTypes.ENUM('android', 'ios'),
      allowNull: false,
    },
    appVersion: {
      type: DataTypes.STRING(50),
      allowNull: true,
    },
    isActive: {
      type: DataTypes.BOOLEAN,
      defaultValue: true,
    },
    lastActiveAt: {
      type: DataTypes.DATE,
      allowNull: true,
    },
  },
  {
    sequelize,
    tableName: 'fcm_tokens',
    timestamps: true,
    indexes: [
      { fields: ['deviceId'] },
      { fields: ['isActive'] },
      { fields: ['platform'] },
    ],
  }
);

export default FCMToken;
