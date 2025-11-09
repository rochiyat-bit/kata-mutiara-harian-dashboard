'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('fcm_tokens', {
      id: {
        type: Sequelize.UUID,
        defaultValue: Sequelize.UUIDV4,
        primaryKey: true,
      },
      deviceId: {
        type: Sequelize.STRING(255),
        allowNull: false,
        unique: true,
      },
      fcmToken: {
        type: Sequelize.TEXT,
        allowNull: false,
      },
      platform: {
        type: Sequelize.ENUM('android', 'ios'),
        allowNull: false,
      },
      appVersion: {
        type: Sequelize.STRING(50),
        allowNull: true,
      },
      isActive: {
        type: Sequelize.BOOLEAN,
        defaultValue: true,
      },
      lastActiveAt: {
        type: Sequelize.DATE,
        allowNull: true,
      },
      createdAt: {
        type: Sequelize.DATE,
        allowNull: false,
      },
      updatedAt: {
        type: Sequelize.DATE,
        allowNull: false,
      },
    });

    await queryInterface.addIndex('fcm_tokens', ['deviceId']);
    await queryInterface.addIndex('fcm_tokens', ['isActive']);
    await queryInterface.addIndex('fcm_tokens', ['platform']);
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.dropTable('fcm_tokens');
  },
};
