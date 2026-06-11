const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Todo = sequelize.define('Todo', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  user_id: { type: DataTypes.INTEGER, allowNull: false },
  title: { type: DataTypes.STRING(200), allowNull: false },
  is_completed: { type: DataTypes.BOOLEAN, defaultValue: false },
  due_date: { type: DataTypes.DATEONLY }
}, { tableName: 'todos', timestamps: true, createdAt: 'created_at', updatedAt: 'updated_at' });

module.exports = Todo;
