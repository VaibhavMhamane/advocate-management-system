const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Client = sequelize.define('Client', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  name: { type: DataTypes.STRING(100), allowNull: false },
  email: { type: DataTypes.STRING(100) },
  phone: { type: DataTypes.STRING(20), allowNull: false },
  address: { type: DataTypes.TEXT },
  city: { type: DataTypes.STRING(100) },
  state: { type: DataTypes.STRING(100) },
  occupation: { type: DataTypes.STRING(100) },
  dob: { type: DataTypes.DATEONLY },
  gender: { type: DataTypes.ENUM('male', 'female', 'other') },
  id_proof: { type: DataTypes.STRING(50) },
  id_proof_number: { type: DataTypes.STRING(50) },
  notes: { type: DataTypes.TEXT },
  created_by: { type: DataTypes.INTEGER }
}, { tableName: 'clients', timestamps: true, createdAt: 'created_at', updatedAt: 'updated_at' });

module.exports = Client;
