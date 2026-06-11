const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const HearingDate = sequelize.define('HearingDate', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  case_id: { type: DataTypes.INTEGER, allowNull: false },
  hearing_date: { type: DataTypes.DATEONLY, allowNull: false },
  purpose: { type: DataTypes.STRING(200) },
  result: { type: DataTypes.TEXT },
  next_date: { type: DataTypes.DATEONLY },
  judge_name: { type: DataTypes.STRING(100) },
  notes: { type: DataTypes.TEXT },
  sms_sent: { type: DataTypes.BOOLEAN, defaultValue: false },
  email_sent: { type: DataTypes.BOOLEAN, defaultValue: false },
  created_by: { type: DataTypes.INTEGER }
}, { tableName: 'hearing_dates', timestamps: true, createdAt: 'created_at', updatedAt: 'updated_at' });

module.exports = HearingDate;
