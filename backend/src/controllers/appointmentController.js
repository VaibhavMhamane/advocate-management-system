const Appointment = require('../models/Appointment');
const Client = require('../models/Client');
const User = require('../models/User');
const { sendSMS, smsTemplates } = require('../services/smsService');
const { sendEmail, templates } = require('../services/emailService');

const getAll = async (req, res) => {
  try {
    const appointments = await Appointment.findAll({
      include: [
        { model: Client, attributes: ['name', 'phone', 'email'] },
        { model: User, as: 'lawyer', attributes: ['name', 'email'] }
      ],
      order: [['appointment_date', 'DESC']]
    });
    res.json(appointments);
  } catch (e) { res.status(500).json({ message: e.message }); }
};

const getOne = async (req, res) => {
  try {
    const appt = await Appointment.findByPk(req.params.id, {
      include: [
        { model: Client, attributes: ['name', 'phone', 'email'] },
        { model: User, as: 'lawyer', attributes: ['name', 'email'] }
      ]
    });
    if (!appt) return res.status(404).json({ message: 'Appointment not found.' });
    res.json(appt);
  } catch (e) { res.status(500).json({ message: e.message }); }
};

const create = async (req, res) => {
  try {
    const appt = await Appointment.create({ ...req.body, created_by: req.user.id });
    const client = await Client.findByPk(appt.client_id);
    const lawyer = await User.findByPk(appt.lawyer_id);
    if (client) {
      const dateStr = new Date(appt.appointment_date).toLocaleString('en-IN');
      const lawyerName = lawyer ? lawyer.name : 'our lawyer';
      if (client.phone) await sendSMS(client.phone, smsTemplates.appointmentConfirmed(client.name, dateStr, lawyerName));
      if (client.email) {
        const { subject, html } = templates.appointmentConfirmed(client.name, dateStr, lawyerName);
        await sendEmail({ to: client.email, subject, html });
        await appt.update({ email_sent: true, sms_sent: true });
      }
    }
    res.status(201).json({ message: 'Appointment created.', appointment: appt });
  } catch (e) { res.status(500).json({ message: e.message }); }
};

const update = async (req, res) => {
  try {
    const appt = await Appointment.findByPk(req.params.id);
    if (!appt) return res.status(404).json({ message: 'Appointment not found.' });
    await appt.update(req.body);
    res.json({ message: 'Appointment updated.', appointment: appt });
  } catch (e) { res.status(500).json({ message: e.message }); }
};

const remove = async (req, res) => {
  try {
    const appt = await Appointment.findByPk(req.params.id);
    if (!appt) return res.status(404).json({ message: 'Appointment not found.' });
    await appt.destroy();
    res.json({ message: 'Appointment deleted.' });
  } catch (e) { res.status(500).json({ message: e.message }); }
};

module.exports = { getAll, getOne, create, update, remove };
