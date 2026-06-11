const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Appointment = sequelize.define('Appointment', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  client_id: { type: DataTypes.INTEGER },
  lawyer_id: { type: DataTypes.INTEGER },
  appointment_date: { type: DataTypes.DATE, allowNull: false },
  purpose: { type: DataTypes.STRING(200) },
  status: { type: DataTypes.ENUM('pending', 'confirmed', 'cancelled'), defaultValue: 'pending' },
  notes: { type: DataTypes.TEXT },
  sms_sent: { type: DataTypes.BOOLEAN, defaultValue: false },
  email_sent: { type: DataTypes.BOOLEAN, defaultValue: false },
  created_by: { type: DataTypes.INTEGER }
}, { tableName: 'appointments', timestamps: true, createdAt: 'created_at', updatedAt: 'updated_at' });

module.exports = Appointment;
