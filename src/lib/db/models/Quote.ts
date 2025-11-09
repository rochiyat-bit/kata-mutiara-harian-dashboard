import { DataTypes, Model, Optional } from 'sequelize';
import sequelize from '../sequelize';

interface QuoteAttributes {
  id: string;
  content: string;
  author?: string;
  category?: string;
  imageUrl?: string;
  scheduledDate?: string;
  scheduledTime?: string;
  publishedAt?: Date;
  status: 'draft' | 'scheduled' | 'published';
  isFeatured: boolean;
  viewCount: number;
  shareCount: number;
  createdBy: string;
  createdAt?: Date;
  updatedAt?: Date;
}

interface QuoteCreationAttributes extends Optional<QuoteAttributes, 'id' | 'author' | 'category' | 'imageUrl' | 'scheduledDate' | 'scheduledTime' | 'publishedAt' | 'isFeatured' | 'viewCount' | 'shareCount' | 'createdAt' | 'updatedAt'> {}

class Quote extends Model<QuoteAttributes, QuoteCreationAttributes> implements QuoteAttributes {
  public id!: string;
  public content!: string;
  public author?: string;
  public category?: string;
  public imageUrl?: string;
  public scheduledDate?: string;
  public scheduledTime?: string;
  public publishedAt?: Date;
  public status!: 'draft' | 'scheduled' | 'published';
  public isFeatured!: boolean;
  public viewCount!: number;
  public shareCount!: number;
  public createdBy!: string;

  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

Quote.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    content: {
      type: DataTypes.TEXT,
      allowNull: false,
      validate: {
        notEmpty: true,
        len: [10, 5000],
      },
    },
    author: {
      type: DataTypes.STRING(255),
      allowNull: true,
    },
    category: {
      type: DataTypes.STRING(100),
      allowNull: true,
    },
    imageUrl: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    scheduledDate: {
      type: DataTypes.DATEONLY,
      allowNull: true,
    },
    scheduledTime: {
      type: DataTypes.TIME,
      allowNull: true,
      defaultValue: '06:00:00',
    },
    publishedAt: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    status: {
      type: DataTypes.ENUM('draft', 'scheduled', 'published'),
      defaultValue: 'draft',
    },
    isFeatured: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
    viewCount: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
    },
    shareCount: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
    },
    createdBy: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'users',
        key: 'id',
      },
    },
  },
  {
    sequelize,
    tableName: 'quotes',
    timestamps: true,
    indexes: [
      { fields: ['status'] },
      { fields: ['scheduledDate'] },
      { fields: ['category'] },
      { fields: ['createdBy'] },
    ],
  }
);

export default Quote;
