'use strict';
module.exports = {
  async up (queryInterface, Sequelize) {
    return queryInterface.bulkInsert('Users', [{
      username: 'admin',
      password: 'admin123', // Dalam produksi, gunakan bcrypt untuk hash password
      role: 'admin',
      createdAt: new Date(),
      updatedAt: new Date()
    }]);
  },
  async down (queryInterface, Sequelize) {
    return queryInterface.bulkDelete('Users', { username: 'admin' }, {});
  }
};