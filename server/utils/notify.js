const sendNotification = async ({ to, email, studentName, status, batchName }) => {
  const message =
    `BatchBuddy alert: ${studentName} was marked ${status} in batch "${batchName}" today.`;

  // Email stub
  if (email) {
    console.log(`[EMAIL] To: ${email} | ${message}`);
  }

  // SMS/WhatsApp stub
  if (to) {
    console.log(`[SMS] To: ${to} | ${message}`);
  }

  // TODO: integrate real providers (SendGrid, Twilio, MSG91, etc.)
};

module.exports = sendNotification;
