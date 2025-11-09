'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('analytics', {
      id: {
        type: Sequelize.UUID,
        defaultValue: Sequelize.UUIDV4,
        primaryKey: true,
      },
      date: {
        type: Sequelize.DATEONLY,
        allowNull: false,
        unique: true,
      },
      totalQuotesPublished: {
        type: Sequelize.INTEGER,
        defaultValue: 0,
      },
      totalUsersActive: {
        type: Sequelize.INTEGER,
        defaultValue: 0,
      },
      totalNotificationsSent: {
        type: Sequelize.INTEGER,
        defaultValue: 0,
      },
      totalShares: {
        type: Sequelize.INTEGER,
        defaultValue: 0,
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

    await queryInterface.addIndex('analytics', ['date']);
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.dropTable('analytics');
  },
};
