const sequelize = require('../config/db');
const User = require('./User');
const Client = require('./Client');
const Court = require('./Court');
const Case = require('./Case');
const Contact = require('./Contact');
const OppositeLawyer = require('./OppositeLawyer');
const HearingDate = require('./HearingDate');
const LobbyingList = require('./LobbyingList');
const Appointment = require('./Appointment');
const Task = require('./Task');
const Todo = require('./Todo');
const Leave = require('./Leave');

// Case associations
Case.belongsTo(Client, { foreignKey: 'client_id' });
Case.belongsTo(Court, { foreignKey: 'court_id' });
Case.belongsTo(User, { as: 'assignedLawyer', foreignKey: 'assigned_lawyer_id' });
Case.belongsTo(OppositeLawyer, { foreignKey: 'opposite_lawyer_id' });
Client.hasMany(Case, { foreignKey: 'client_id' });

// HearingDate associations
HearingDate.belongsTo(Case, { foreignKey: 'case_id' });
Case.hasMany(HearingDate, { foreignKey: 'case_id' });

// Appointment associations
Appointment.belongsTo(Client, { foreignKey: 'client_id' });
Appointment.belongsTo(User, { as: 'lawyer', foreignKey: 'lawyer_id' });

// Task associations
Task.belongsTo(User, { as: 'assignee', foreignKey: 'assigned_to' });
Task.belongsTo(Case, { foreignKey: 'case_id' });

// Leave associations
Leave.belongsTo(User, { foreignKey: 'user_id' });

// Todo associations
Todo.belongsTo(User, { foreignKey: 'user_id' });

// Contact associations
Contact.belongsTo(User, { foreignKey: 'created_by' });

// LobbyingList associations
LobbyingList.belongsTo(Case, { foreignKey: 'case_id' });

// OppositeLawyer associations
OppositeLawyer.belongsTo(Court, { foreignKey: 'court_id' });

module.exports = {
  sequelize, User, Client, Court, Case, Contact,
  OppositeLawyer, HearingDate, LobbyingList,
  Appointment, Task, Todo, Leave
};
