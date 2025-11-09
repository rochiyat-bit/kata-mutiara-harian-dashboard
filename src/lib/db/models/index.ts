import sequelize from '../sequelize';
import User from './User';
import Quote from './Quote';
import FCMToken from './FCMToken';
import NotificationLog from './NotificationLog';
import Analytics from './Analytics';

// Define associations
User.hasMany(Quote, {
  foreignKey: 'createdBy',
  as: 'quotes',
});

Quote.belongsTo(User, {
  foreignKey: 'createdBy',
  as: 'creator',
});

Quote.hasMany(NotificationLog, {
  foreignKey: 'quoteId',
  as: 'notifications',
});

NotificationLog.belongsTo(Quote, {
  foreignKey: 'quoteId',
  as: 'quote',
});

export {
  sequelize,
  User,
  Quote,
  FCMToken,
  NotificationLog,
  Analytics,
};

export default {
  sequelize,
  User,
  Quote,
  FCMToken,
  NotificationLog,
  Analytics,
};
