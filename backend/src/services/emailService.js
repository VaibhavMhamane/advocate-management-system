const nodemailer = require('nodemailer');
require('dotenv').config();

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_APP_PASSWORD
  }
});

const sendEmail = async ({ to, subject, html, text }) => {
  try {
    const info = await transporter.sendMail({
      from: `"Advocate App" <${process.env.GMAIL_USER}>`,
      to,
      subject,
      html: html || `<p>${text}</p>`,
      text
    });
    console.log('Email sent:', info.messageId);
    return { success: true, messageId: info.messageId };
  } catch (error) {
    console.error('Email error:', error.message);
    return { success: false, error: error.message };
  }
};

// Email templates
const templates = {
  appointmentConfirmed: (clientName, date, lawyerName) => ({
    subject: 'Appointment Confirmed — Advocate App',
    html: `
      <div style="font-family:Arial,sans-serif;max-width:600px;margin:auto;border:1px solid #e5e7eb;border-radius:8px;overflow:hidden;">
        <div style="background:linear-gradient(135deg,#6C63FF,#A78BFA);padding:30px;text-align:center;">
          <h1 style="color:white;margin:0;">⚖️ Advocate App</h1>
        </div>
        <div style="padding:30px;">
          <h2 style="color:#1E1B4B;">Appointment Confirmed</h2>
          <p>Dear <strong>${clientName}</strong>,</p>
          <p>Your appointment has been confirmed with <strong>${lawyerName}</strong>.</p>
          <div style="background:#F5F3FF;border-left:4px solid #6C63FF;padding:15px;margin:20px 0;border-radius:4px;">
            <p style="margin:0;"><strong>📅 Date & Time:</strong> ${date}</p>
          </div>
          <p>Please arrive 10 minutes early. For any queries, contact our office.</p>
          <p style="color:#9CA3AF;font-size:12px;margin-top:30px;">This is an automated message from Advocate App.</p>
        </div>
      </div>`
  }),

  hearingReminder: (clientName, caseTitle, hearingDate, courtName) => ({
    subject: `Hearing Reminder: ${caseTitle}`,
    html: `
      <div style="font-family:Arial,sans-serif;max-width:600px;margin:auto;border:1px solid #e5e7eb;border-radius:8px;overflow:hidden;">
        <div style="background:linear-gradient(135deg,#6C63FF,#A78BFA);padding:30px;text-align:center;">
          <h1 style="color:white;margin:0;">⚖️ Advocate App</h1>
        </div>
        <div style="padding:30px;">
          <h2 style="color:#1E1B4B;">📋 Hearing Date Reminder</h2>
          <p>Dear <strong>${clientName}</strong>,</p>
          <p>This is a reminder for your upcoming court hearing:</p>
          <div style="background:#F5F3FF;border-left:4px solid #6C63FF;padding:15px;margin:20px 0;border-radius:4px;">
            <p style="margin:5px 0;"><strong>📂 Case:</strong> ${caseTitle}</p>
            <p style="margin:5px 0;"><strong>📅 Hearing Date:</strong> ${hearingDate}</p>
            <p style="margin:5px 0;"><strong>🏛️ Court:</strong> ${courtName}</p>
          </div>
          <p>Please ensure you are present on the above date.</p>
          <p style="color:#9CA3AF;font-size:12px;margin-top:30px;">This is an automated message from Advocate App.</p>
        </div>
      </div>`
  }),

  taskAssigned: (staffName, taskTitle, dueDate) => ({
    subject: `New Task Assigned: ${taskTitle}`,
    html: `
      <div style="font-family:Arial,sans-serif;max-width:600px;margin:auto;border:1px solid #e5e7eb;border-radius:8px;overflow:hidden;">
        <div style="background:linear-gradient(135deg,#6C63FF,#A78BFA);padding:30px;text-align:center;">
          <h1 style="color:white;margin:0;">⚖️ Advocate App</h1>
        </div>
        <div style="padding:30px;">
          <h2 style="color:#1E1B4B;">✅ New Task Assigned</h2>
          <p>Dear <strong>${staffName}</strong>,</p>
          <p>A new task has been assigned to you:</p>
          <div style="background:#F5F3FF;border-left:4px solid #6C63FF;padding:15px;margin:20px 0;border-radius:4px;">
            <p style="margin:5px 0;"><strong>📋 Task:</strong> ${taskTitle}</p>
            <p style="margin:5px 0;"><strong>📅 Due Date:</strong> ${dueDate}</p>
          </div>
          <p style="color:#9CA3AF;font-size:12px;margin-top:30px;">This is an automated message from Advocate App.</p>
        </div>
      </div>`
  }),

  passwordReset: (name, resetLink) => ({
    subject: 'Password Reset Request — Advocate App',
    html: `
      <div style="font-family:Arial,sans-serif;max-width:600px;margin:auto;border:1px solid #e5e7eb;border-radius:8px;overflow:hidden;">
        <div style="background:linear-gradient(135deg,#6C63FF,#A78BFA);padding:30px;text-align:center;">
          <h1 style="color:white;margin:0;">⚖️ Advocate App</h1>
        </div>
        <div style="padding:30px;">
          <h2 style="color:#1E1B4B;">🔐 Password Reset</h2>
          <p>Dear <strong>${name}</strong>,</p>
          <p>You requested a password reset. Click the button below to set a new password:</p>
          <div style="text-align:center;margin:30px 0;">
            <a href="${resetLink}" style="background:linear-gradient(135deg,#6C63FF,#A78BFA);color:white;padding:15px 30px;border-radius:8px;text-decoration:none;font-weight:bold;">Reset Password</a>
          </div>
          <p style="color:#9CA3AF;">This link expires in 1 hour. If you did not request this, ignore this email.</p>
        </div>
      </div>`
  })
};

module.exports = { sendEmail, templates };
