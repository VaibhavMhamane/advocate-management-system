const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Contact = sequelize.define('Contact', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  name: { type: DataTypes.STRING(100), allowNull: false },
  phone: { type: DataTypes.STRING(20) },
  email: { type: DataTypes.STRING(100) },
  address: { type: DataTypes.TEXT },
  type: { type: DataTypes.ENUM('client', 'witness', 'party', 'opposite', 'other'), defaultValue: 'other' },
  notes: { type: DataTypes.TEXT },
  created_by: { type: DataTypes.INTEGER }
}, { tableName: 'contacts', timestamps: true, createdAt: 'created_at', updatedAt: 'updated_at' });

module.exports = Contact;
