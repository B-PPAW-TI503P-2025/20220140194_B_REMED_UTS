'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class BorrowLog extends Model {
    /**
     * Helper method for defining associations.
     */
    static associate(models) {
      // Menghubungkan log ke tabel Book (Setiap log memiliki 1 buku)
      this.belongsTo(models.Book, { 
        foreignKey: 'bookId',
        onDelete: 'CASCADE' // Jika buku dihapus, log yang berkaitan ikut terhapus (opsional)
      });

      // Menghubungkan log ke tabel User (Setiap log memiliki 1 peminjam/murid)
      // Ini kunci agar Admin bisa melihat log.User.username
      this.belongsTo(models.User, { 
        foreignKey: 'userId',
        onDelete: 'CASCADE' 
      });
    }
  }
  
  BorrowLog.init({
    userId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'Users', // Merujuk ke nama tabel Users
        key: 'id'
      },
      validate: { 
        notNull: { msg: "User ID wajib diisi" },
        notEmpty: { msg: "User ID tidak boleh kosong" } 
      }
    },
    bookId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'Books', // Merujuk ke nama tabel Books
        key: 'id'
      },
      validate: {
        notNull: { msg: "Book ID wajib diisi" }
      }
    },
    latitude: {
      type: DataTypes.FLOAT,
      allowNull: false,
      validate: {
        isFloat: { msg: "Latitude harus berupa angka" },
        min: { args: [-90], msg: "Latitude tidak valid (min -90)" },
        max: { args: [90], msg: "Latitude tidak valid (max 90)" }
      }
    },
    longitude: {
      type: DataTypes.FLOAT,
      allowNull: false,
      validate: {
        isFloat: { msg: "Longitude harus berupa angka" },
        min: { args: [-180], msg: "Longitude tidak valid (min -180)" },
        max: { args: [180], msg: "Longitude tidak valid (max 180)" }
      }
    },
  }, {
    sequelize,
    modelName: 'BorrowLog',
    tableName: 'BorrowLogs', // Memastikan nama tabel konsisten
  });
  
  return BorrowLog;
};