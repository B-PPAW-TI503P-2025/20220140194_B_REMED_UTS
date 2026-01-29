// models/borrowlog.js
'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class BorrowLog extends Model {}
  BorrowLog.init({
    userId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      validate: { notEmpty: { msg: "User ID wajib diisi" } }
    },
    bookId: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    latitude: {
      type: DataTypes.FLOAT,
      allowNull: false,
      validate: {
        min: { args: [-90], msg: "Latitude tidak valid (min -90)" },
        max: { args: [90], msg: "Latitude tidak valid (max 90)" }
      }
    },
    longitude: {
      type: DataTypes.FLOAT,
      allowNull: false,
      validate: {
        min: { args: [-180], msg: "Longitude tidak valid (min -180)" },
        max: { args: [180], msg: "Longitude tidak valid (max 180)" }
      }
    }
  }, {
    sequelize,
    modelName: 'BorrowLog',
  });
  return BorrowLog;
};