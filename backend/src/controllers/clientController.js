const Client = require('../models/Client');
const { sendSMS, smsTemplates } = require('../services/smsService');
const { sendEmail, templates } = require('../services/emailService');

const getAll = async (req, res) => {
  try {
    const clients = await Client.findAll({ order: [['created_at', 'DESC']] });
    res.json(clients);
  } catch (e) { res.status(500).json({ message: e.message }); }
};

const getOne = async (req, res) => {
  try {
    const client = await Client.findByPk(req.params.id);
    if (!client) return res.status(404).json({ message: 'Client not found.' });
    res.json(client);
  } catch (e) { res.status(500).json({ message: e.message }); }
};

const create = async (req, res) => {
  try {
    const client = await Client.create({ ...req.body, created_by: req.user.id });
    // Send welcome SMS
    if (client.phone) {
      await sendSMS(client.phone, `Welcome ${client.name}! You have been registered as a client. - Advocate App`);
    }
    // Send welcome Email
    if (client.email) {
      await sendEmail({
        to: client.email,
        subject: 'Welcome to Advocate App',
        html: `<h2>Dear ${client.name},</h2><p>You have been successfully registered as a client in our system.</p>`
      });
    }
    res.status(201).json({ message: 'Client created.', client });
  } catch (e) { res.status(500).json({ message: e.message }); }
};

const update = async (req, res) => {
  try {
    const client = await Client.findByPk(req.params.id);
    if (!client) return res.status(404).json({ message: 'Client not found.' });
    await client.update(req.body);
    res.json({ message: 'Client updated.', client });
  } catch (e) { res.status(500).json({ message: e.message }); }
};

const remove = async (req, res) => {
  try {
    const client = await Client.findByPk(req.params.id);
    if (!client) return res.status(404).json({ message: 'Client not found.' });
    await client.destroy();
    res.json({ message: 'Client deleted.' });
  } catch (e) { res.status(500).json({ message: e.message }); }
};

module.exports = { getAll, getOne, create, update, remove };
