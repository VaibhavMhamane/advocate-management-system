const Case = require('../models/Case');
const Client = require('../models/Client');
const Court = require('../models/Court');
const User = require('../models/User');
const OppositeLawyer = require('../models/OppositeLawyer');
const { sendSMS, smsTemplates } = require('../services/smsService');
const { sendEmail } = require('../services/emailService');

const getAll = async (req, res) => {
  try {
    const cases = await Case.findAll({
      include: [
        { model: Client, attributes: ['name', 'phone', 'email'] },
        { model: Court, attributes: ['name', 'location'] },
        { model: User, as: 'assignedLawyer', attributes: ['name', 'email'] }
      ],
      order: [['created_at', 'DESC']]
    });
    res.json(cases);
  } catch (e) { res.status(500).json({ message: e.message }); }
};

const getOne = async (req, res) => {
  try {
    const c = await Case.findByPk(req.params.id, {
      include: [
        { model: Client, attributes: ['name', 'phone', 'email'] },
        { model: Court, attributes: ['name', 'location'] },
        { model: User, as: 'assignedLawyer', attributes: ['name', 'email'] },
        { model: OppositeLawyer, attributes: ['name', 'phone'] }
      ]
    });
    if (!c) return res.status(404).json({ message: 'Case not found.' });
    res.json(c);
  } catch (e) { res.status(500).json({ message: e.message }); }
};

const create = async (req, res) => {
  try {
    const newCase = await Case.create({ ...req.body, created_by: req.user.id });
    // Notify client
    const client = await Client.findByPk(newCase.client_id);
    if (client) {
      if (client.phone) await sendSMS(client.phone, smsTemplates.caseRegistered(client.name, newCase.case_number || newCase.id));
      if (client.email) await sendEmail({
        to: client.email,
        subject: `Case Registered: ${newCase.title}`,
        html: `<h2>Dear ${client.name},</h2><p>Your case <strong>${newCase.title}</strong> (Case No: ${newCase.case_number || newCase.id}) has been registered.</p>`
      });
    }
    res.status(201).json({ message: 'Case created.', case: newCase });
  } catch (e) { res.status(500).json({ message: e.message }); }
};

const update = async (req, res) => {
  try {
    const c = await Case.findByPk(req.params.id);
    if (!c) return res.status(404).json({ message: 'Case not found.' });
    await c.update(req.body);
    res.json({ message: 'Case updated.', case: c });
  } catch (e) { res.status(500).json({ message: e.message }); }
};

const remove = async (req, res) => {
  try {
    const c = await Case.findByPk(req.params.id);
    if (!c) return res.status(404).json({ message: 'Case not found.' });
    await c.destroy();
    res.json({ message: 'Case deleted.' });
  } catch (e) { res.status(500).json({ message: e.message }); }
};

module.exports = { getAll, getOne, create, update, remove };
