'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.bulkInsert('Books', [
      {
        title: 'Laskar Pelangi',
        author: 'Andrea Hirata',
        stock: 10,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        title: 'Bumi Manusia',
        author: 'Pramoedya Ananta Toer',
        stock: 5,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        title: 'Filosofi Teras',
        author: 'Henry Manampiring',
        stock: 7,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        title: 'Clean Code',
        author: 'Robert C. Martin',
        stock: 3,
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ], {});
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.bulkDelete('Books', null, {});
  }
};