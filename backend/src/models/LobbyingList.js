const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const LobbyingList = sequelize.define('LobbyingList', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  case_id: { type: DataTypes.INTEGER, allowNull: false },
  title: { type: DataTypes.STRING(200) },
  description: { type: DataTypes.TEXT },
  date: { type: DataTypes.DATEONLY },
  status: { type: DataTypes.ENUM('pending', 'done'), defaultValue: 'pending' },
  created_by: { type: DataTypes.INTEGER }
}, { tableName: 'lobbying_list', timestamps: true, createdAt: 'created_at', updatedAt: 'updated_at' });

module.exports = LobbyingList;
