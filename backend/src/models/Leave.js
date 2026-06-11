const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Leave = sequelize.define('Leave', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  user_id: { type: DataTypes.INTEGER, allowNull: false },
  leave_type: { type: DataTypes.ENUM('casual', 'sick', 'earned', 'maternity', 'other'), defaultValue: 'casual' },
  start_date: { type: DataTypes.DATEONLY, allowNull: false },
  end_date: { type: DataTypes.DATEONLY, allowNull: false },
  reason: { type: DataTypes.TEXT },
  status: { type: DataTypes.ENUM('pending', 'approved', 'rejected'), defaultValue: 'pending' },
  approved_by: { type: DataTypes.INTEGER }
}, { tableName: 'leaves', timestamps: true, createdAt: 'created_at', updatedAt: 'updated_at' });

module.exports = Leave;
