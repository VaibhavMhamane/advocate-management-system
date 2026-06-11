const { Op } = require('sequelize');
const Client = require('../models/Client');
const Case = require('../models/Case');
const User = require('../models/User');
const Appointment = require('../models/Appointment');
const Task = require('../models/Task');
const Todo = require('../models/Todo');
const HearingDate = require('../models/HearingDate');
const Contact = require('../models/Contact');

// GET /api/dashboard/stats
const getStats = async (req, res) => {
  try {
    const [
      totalClients,
      totalLawyers,
      totalContacts,
      runningCases,
      waitingCases,
      closedCases,
      totalStaff,
      pendingTasks
    ] = await Promise.all([
      Client.count(),
      User.count({ where: { role: 'lawyer' } }),
      Contact.count(),
      Case.count({ where: { status: 'running' } }),
      Case.count({ where: { status: 'waiting' } }),
      Case.count({ where: { status: 'closed' } }),
      User.count({ where: { role: 'staff' } }),
      Task.count({ where: { status: 'pending' } })
    ]);

    res.json({
      clients: totalClients,
      lawyers: totalLawyers,
      contacts: totalContacts,
      runningCases,
      waitingCases,
      closedCases,
      staff: totalStaff,
      pendingTasks
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error.', error: error.message });
  }
};

// GET /api/dashboard/todos
const getTodos = async (req, res) => {
  try {
    const todos = await Todo.findAll({
      where: { user_id: req.user.id },
      order: [['created_at', 'DESC']]
    });
    res.json(todos);
  } catch (error) {
    res.status(500).json({ message: 'Server error.', error: error.message });
  }
};

// GET /api/dashboard/calendar
const getCalendarEvents = async (req, res) => {
  try {
    const { month, year } = req.query;
    const startDate = new Date(year || new Date().getFullYear(), (month || new Date().getMonth()), 1);
    const endDate = new Date(year || new Date().getFullYear(), (month || new Date().getMonth()) + 1, 0);

    const hearings = await HearingDate.findAll({
      where: {
        hearing_date: { [Op.between]: [startDate, endDate] }
      },
      include: [{ model: Case, attributes: ['title', 'case_number'] }]
    });

    const appointments = await Appointment.findAll({
      where: {
        appointment_date: { [Op.between]: [startDate, endDate] }
      }
    });

    res.json({ hearings, appointments });
  } catch (error) {
    res.status(500).json({ message: 'Server error.', error: error.message });
  }
};

// GET /api/dashboard/recent-activities
const getRecentActivities = async (req, res) => {
  try {
    const recentCases = await Case.findAll({
      limit: 5,
      order: [['created_at', 'DESC']],
      include: [{ model: Client, attributes: ['name'] }]
    });
    const recentAppointments = await Appointment.findAll({
      limit: 5,
      order: [['created_at', 'DESC']],
      include: [{ model: Client, attributes: ['name'] }]
    });
    res.json({ recentCases, recentAppointments });
  } catch (error) {
    res.status(500).json({ message: 'Server error.', error: error.message });
  }
};

module.exports = { getStats, getTodos, getCalendarEvents, getRecentActivities };
