'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class Book extends Model {
    /**
     * Helper method for defining associations.
     * Bagian ini SANGAT PENTING agar fitur 'include' di controller tidak Error 500.
     */
    static associate(models) {
      // Relasi: Satu buku bisa memiliki banyak riwayat peminjaman (BorrowLog)
      // Foreign Key 'bookId' di tabel BorrowLog akan merujuk ke 'id' di tabel ini.
      this.hasMany(models.BorrowLog, { foreignKey: 'bookId' });
    }
  }

  Book.init({
    title: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notEmpty: { msg: "Judul buku tidak boleh kosong" },
      }
    },
    author: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notEmpty: { msg: "Nama penulis tidak boleh kosong" },
      }
    },
    stock: {
      type: DataTypes.INTEGER,
      allowNull: false,
      validate: {
        isInt: { msg: "Stok harus berupa angka" },
        min: { args: [0], msg: "Stok tidak boleh negatif" }
      }
    }
  }, {
    sequelize,
    modelName: 'Book',
  });

  return Book;
};