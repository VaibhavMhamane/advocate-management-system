const makeController = (Model, includes = []) => ({
  getAll: async (req, res) => {
    try {
      const items = await Model.findAll({ include: includes, order: [['created_at', 'DESC']] });
      res.json(items);
    } catch (e) { res.status(500).json({ message: e.message }); }
  },
  getOne: async (req, res) => {
    try {
      const item = await Model.findByPk(req.params.id, { include: includes });
      if (!item) return res.status(404).json({ message: 'Not found.' });
      res.json(item);
    } catch (e) { res.status(500).json({ message: e.message }); }
  },
  create: async (req, res) => {
    try {
      const created_by = req.user ? req.user.id : null;
      const item = await Model.create({ ...req.body, created_by });
      res.status(201).json({ message: 'Created successfully.', data: item });
    } catch (e) { res.status(500).json({ message: e.message }); }
  },
  update: async (req, res) => {
    try {
      const item = await Model.findByPk(req.params.id);
      if (!item) return res.status(404).json({ message: 'Not found.' });
      await item.update(req.body);
      res.json({ message: 'Updated successfully.', data: item });
    } catch (e) { res.status(500).json({ message: e.message }); }
  },
  remove: async (req, res) => {
    try {
      const item = await Model.findByPk(req.params.id);
      if (!item) return res.status(404).json({ message: 'Not found.' });
      await item.destroy();
      res.json({ message: 'Deleted successfully.' });
    } catch (e) { res.status(500).json({ message: e.message }); }
  }
});

const Contact = require('../models/Contact');
const Court = require('../models/Court');
const Task = require('../models/Task');
const Todo = require('../models/Todo');
const Leave = require('../models/Leave');
const OppositeLawyer = require('../models/OppositeLawyer');
const LobbyingList = require('../models/LobbyingList');
const HearingDate = require('../models/HearingDate');
const User = require('../models/User');
const Case = require('../models/Case');
const { sendSMS, smsTemplates } = require('../services/smsService');
const { sendEmail, templates } = require('../services/emailService');

const contactController = makeController(Contact);
const courtController = makeController(Court);
const oppositeLawyerController = makeController(OppositeLawyer);
const lobbyingController = makeController(LobbyingList);
const hearingController = makeController(HearingDate);

// Task controller with email notification
const taskController = {
  ...makeController(Task),
  create: async (req, res) => {
    try {
      const task = await Task.create({ ...req.body, created_by: req.user.id });
      // Notify assigned user
      if (task.assigned_to) {
        const assignee = await User.findByPk(task.assigned_to);
        if (assignee && assignee.email) {
          const dueDateStr = task.due_date || 'Not specified';
          const { subject, html } = templates.taskAssigned(assignee.name, task.title, dueDateStr);
          await sendEmail({ to: assignee.email, subject, html });
          if (assignee.phone) await sendSMS(assignee.phone, smsTemplates.taskAssigned(assignee.name, task.title, dueDateStr));
        }
      }
      res.status(201).json({ message: 'Task created.', data: task });
    } catch (e) { res.status(500).json({ message: e.message }); }
  }
};

// Todo controller scoped to user
const todoController = {
  getAll: async (req, res) => {
    try {
      const todos = await Todo.findAll({ where: { user_id: req.user.id }, order: [['created_at', 'DESC']] });
      res.json(todos);
    } catch (e) { res.status(500).json({ message: e.message }); }
  },
  create: async (req, res) => {
    try {
      const todo = await Todo.create({ ...req.body, user_id: req.user.id });
      res.status(201).json({ message: 'Todo created.', data: todo });
    } catch (e) { res.status(500).json({ message: e.message }); }
  },
  toggle: async (req, res) => {
    try {
      const todo = await Todo.findByPk(req.params.id);
      if (!todo) return res.status(404).json({ message: 'Todo not found.' });
      await todo.update({ is_completed: !todo.is_completed });
      res.json({ message: 'Todo toggled.', data: todo });
    } catch (e) { res.status(500).json({ message: e.message }); }
  },
  remove: async (req, res) => {
    try {
      const todo = await Todo.findByPk(req.params.id);
      if (!todo) return res.status(404).json({ message: 'Todo not found.' });
      await todo.destroy();
      res.json({ message: 'Todo deleted.' });
    } catch (e) { res.status(500).json({ message: e.message }); }
  }
};

// Leave controller with SMS on approval/rejection
const leaveController = {
  ...makeController(Leave),
  updateStatus: async (req, res) => {
    try {
      const leave = await Leave.findByPk(req.params.id);
      if (!leave) return res.status(404).json({ message: 'Leave not found.' });
      const { status } = req.body;
      await leave.update({ status, approved_by: req.user.id });
      const user = await User.findByPk(leave.user_id);
      if (user && user.phone) {
        const msg = status === 'approved'
          ? smsTemplates.leaveApproved(user.name, leave.leave_type)
          : smsTemplates.leaveRejected(user.name, leave.leave_type);
        await sendSMS(user.phone, msg);
      }
      res.json({ message: `Leave ${status}.`, data: leave });
    } catch (e) { res.status(500).json({ message: e.message }); }
  }
};

// Human Resource (User) controller
const hrController = {
  getAll: async (req, res) => {
    try {
      const users = await User.findAll({
        attributes: { exclude: ['password', 'reset_token', 'reset_token_expires'] },
        order: [['created_at', 'DESC']]
      });
      res.json(users);
    } catch (e) { res.status(500).json({ message: e.message }); }
  },
  getOne: async (req, res) => {
    try {
      const user = await User.findByPk(req.params.id, {
        attributes: { exclude: ['password', 'reset_token', 'reset_token_expires'] }
      });
      if (!user) return res.status(404).json({ message: 'User not found.' });
      res.json(user);
    } catch (e) { res.status(500).json({ message: e.message }); }
  },
  update: async (req, res) => {
    try {
      const user = await User.findByPk(req.params.id);
      if (!user) return res.status(404).json({ message: 'User not found.' });
      const { name, phone, address, role, is_active } = req.body;
      await user.update({ name, phone, address, role, is_active });
      res.json({ message: 'Staff updated.', data: user });
    } catch (e) { res.status(500).json({ message: e.message }); }
  },
  remove: async (req, res) => {
    try {
      const user = await User.findByPk(req.params.id);
      if (!user) return res.status(404).json({ message: 'User not found.' });
      await user.update({ is_active: false });
      res.json({ message: 'Staff deactivated.' });
    } catch (e) { res.status(500).json({ message: e.message }); }
  }
};

module.exports = {
  contactController, courtController, taskController, todoController,
  leaveController, hrController, oppositeLawyerController,
  lobbyingController, hearingController
};
