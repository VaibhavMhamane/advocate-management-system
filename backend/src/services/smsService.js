const twilio = require('twilio');
require('dotenv').config();

let client;
try {
  client = twilio(process.env.TWILIO_ACCOUNT_SID, process.env.TWILIO_AUTH_TOKEN);
} catch (e) {
  console.warn('Twilio not configured — SMS will be skipped.');
}

const sendSMS = async (to, message) => {
  if (!client || !process.env.TWILIO_ACCOUNT_SID || process.env.TWILIO_ACCOUNT_SID.startsWith('AC')) {
    // Demo mode — log instead of sending
    console.log(`[SMS DEMO] To: ${to} | Message: ${message}`);
    return { success: true, demo: true };
  }
  try {
    const result = await client.messages.create({
      body: message,
      from: process.env.TWILIO_PHONE_NUMBER,
      to
    });
    console.log('SMS sent:', result.sid);
    return { success: true, sid: result.sid };
  } catch (error) {
    console.error('SMS error:', error.message);
    return { success: false, error: error.message };
  }
};

// SMS Templates
const smsTemplates = {
  appointmentConfirmed: (clientName, date, lawyerName) =>
    `Dear ${clientName}, your appointment with ${lawyerName} is confirmed on ${date}. Please be on time. - Advocate App`,

  hearingReminder: (clientName, caseTitle, hearingDate) =>
    `Dear ${clientName}, reminder: Your court hearing for case "${caseTitle}" is scheduled on ${hearingDate}. - Advocate App`,

  caseRegistered: (clientName, caseNumber) =>
    `Dear ${clientName}, your case has been registered successfully. Case No: ${caseNumber}. - Advocate App`,

  taskAssigned: (staffName, taskTitle, dueDate) =>
    `Hi ${staffName}, a new task "${taskTitle}" has been assigned to you. Due: ${dueDate}. - Advocate App`,

  leaveApproved: (staffName, leaveType) =>
    `Hi ${staffName}, your ${leaveType} leave request has been APPROVED. - Advocate App`,

  leaveRejected: (staffName, leaveType) =>
    `Hi ${staffName}, your ${leaveType} leave request has been REJECTED. Please contact admin. - Advocate App`
};

module.exports = { sendSMS, smsTemplates };
