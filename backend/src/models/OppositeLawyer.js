const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const OppositeLawyer = sequelize.define('OppositeLawyer', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  name: { type: DataTypes.STRING(100), allowNull: false },
  phone: { type: DataTypes.STRING(20) },
  email: { type: DataTypes.STRING(100) },
  bar_number: { type: DataTypes.STRING(50) },
  court_id: { type: DataTypes.INTEGER },
  address: { type: DataTypes.TEXT },
  notes: { type: DataTypes.TEXT }
}, { tableName: 'opposite_lawyers', timestamps: true, createdAt: 'created_at', updatedAt: 'updated_at' });

module.exports = OppositeLawyer;
