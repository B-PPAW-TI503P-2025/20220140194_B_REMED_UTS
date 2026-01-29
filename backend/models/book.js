// models/book.js
'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class Book extends Model {}
  Book.init({
    title: {
      type: DataTypes.STRING,
      allowNull: false, // Tidak boleh NULL di database
      validate: {
        notEmpty: { msg: "Judul buku tidak boleh kosong" }, // Tidak boleh string kosong ""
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