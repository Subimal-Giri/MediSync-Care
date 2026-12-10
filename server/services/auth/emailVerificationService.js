const jwt = require('jsonwebtoken');
const config = require('../../config/env');
const logger = require('../../utils/logger');

// Nodemailer transport is intentionally lazy/optional: if EMAIL_* env vars
// are not set, emails are logged instead of sent, so the whole app still
// runs on a laptop with zero SMTP setup.
let transporter = null;
function getTransporter() {
  if (transporter) return transporter;
  if (!config.email.host || !config.email.user) return null;
  // eslint-disable-next-line global-require
  const nodemailer = require('nodemailer');
  transporter = nodemailer.createTransport({
    host: config.email.host,
    port: config.email.port,
    auth: { user: config.email.user, pass: config.email.password },
  });
  return transporter;
}

async function sendMail({ to, subject, html }) {
  const t = getTransporter();
  if (!t) {
    logger.info(`[email:mock] to=${to} subject="${subject}"`);
    return;
  }
  await t.sendMail({ from: config.email.user, to, subject, html });
}

function createEmailVerificationToken(user) {
  return jwt.sign({ sub: user._id.toString(), purpose: 'email_verify' }, config.jwt.accessSecret, {
    expiresIn: '24h',
  });
}

module.exports = { sendMail, createEmailVerificationToken };
