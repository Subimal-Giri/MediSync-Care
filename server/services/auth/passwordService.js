const crypto = require('crypto');

// Short-lived, single-use reset tokens kept in-memory-free by hashing and
// storing on the user document would need a schema field; for this scope we
// generate a signed, stateless token the reset endpoint can verify directly.
const jwt = require('jsonwebtoken');
const config = require('../../config/env');

function createResetToken(user) {
  return jwt.sign({ sub: user._id.toString(), purpose: 'password_reset' }, config.jwt.accessSecret, {
    expiresIn: '30m',
  });
}

function verifyResetToken(token) {
  const payload = jwt.verify(token, config.jwt.accessSecret);
  if (payload.purpose !== 'password_reset') throw new Error('Invalid token purpose');
  return payload;
}

module.exports = { createResetToken, verifyResetToken, randomHex: () => crypto.randomBytes(16).toString('hex') };
