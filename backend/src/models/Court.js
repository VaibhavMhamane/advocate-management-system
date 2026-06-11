const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Court = sequelize.define('Court', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  name: { type: DataTypes.STRING(150), allowNull: false },
  location: { type: DataTypes.STRING(200) },
  bench: { type: DataTypes.STRING(100) },
  district: { type: DataTypes.STRING(100) },
  state: { type: DataTypes.STRING(100) }
}, { tableName: 'courts', timestamps: true, createdAt: 'created_at', updatedAt: 'updated_at' });

module.exports = Court;
