const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Task = sequelize.define('Task', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  title: { type: DataTypes.STRING(200), allowNull: false },
  description: { type: DataTypes.TEXT },
  assigned_to: { type: DataTypes.INTEGER },
  case_id: { type: DataTypes.INTEGER },
  due_date: { type: DataTypes.DATEONLY },
  status: { type: DataTypes.ENUM('pending', 'in_progress', 'completed'), defaultValue: 'pending' },
  priority: { type: DataTypes.ENUM('low', 'medium', 'high'), defaultValue: 'medium' },
  created_by: { type: DataTypes.INTEGER }
}, { tableName: 'tasks', timestamps: true, createdAt: 'created_at', updatedAt: 'updated_at' });

module.exports = Task;
