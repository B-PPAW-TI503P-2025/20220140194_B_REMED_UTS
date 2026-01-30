'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class User extends Model {
    /**
     * Helper method for defining associations.
     * Semua relasi digabung dalam satu fungsi associate saja.
     */
    static associate(models) {
      // Menghubungkan User ke BorrowLog (Satu User bisa punya banyak Log Peminjaman)
      // Ini sangat penting agar Admin bisa menarik data Username dari tabel BorrowLog
      this.hasMany(models.BorrowLog, { 
        foreignKey: 'userId',
        as: 'BorrowLogs' // Alias opsional untuk mempermudah pemanggilan data
      });
    }
  }

  User.init({
    username: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true, // Username tidak boleh sama antar user
      validate: {
        notEmpty: { msg: "Username wajib diisi" }
      }
    },
    password: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notEmpty: { msg: "Password wajib diisi" }
      }
    },
    role: {
      type: DataTypes.STRING,
      allowNull: false,
      defaultValue: 'student', // Default role adalah murid
      validate: {
        isIn: {
          args: [['admin', 'student']],
          msg: "Role harus 'admin' atau 'student'"
        }
      }
    }
  }, {
    sequelize,
    modelName: 'User',
    tableName: 'Users', // Memastikan nama tabel di database adalah Users
  });

  return User;
};