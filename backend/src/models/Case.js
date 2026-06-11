const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Case = sequelize.define('Case', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  case_number: { type: DataTypes.STRING(50), unique: true },
  title: { type: DataTypes.STRING(200), allowNull: false },
  client_id: { type: DataTypes.INTEGER },
  court_id: { type: DataTypes.INTEGER },
  assigned_lawyer_id: { type: DataTypes.INTEGER },
  opposite_lawyer_id: { type: DataTypes.INTEGER },
  status: { type: DataTypes.ENUM('running', 'waiting', 'closed'), defaultValue: 'running' },
  case_type: { type: DataTypes.STRING(100) },
  filed_date: { type: DataTypes.DATEONLY },
  next_hearing_date: { type: DataTypes.DATEONLY },
  description: { type: DataTypes.TEXT },
  created_by: { type: DataTypes.INTEGER }
}, { tableName: 'cases', timestamps: true, createdAt: 'created_at', updatedAt: 'updated_at' });

module.exports = Case;
