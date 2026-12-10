const crypto = require('crypto');

// Human-readable unit/reference IDs, e.g. BU-9F3A2C1D, EVT-7B1...
function generateId(prefix = 'ID') {
  const random = crypto.randomBytes(5).toString('hex').toUpperCase();
  return `${prefix}-${random}`;
}

module.exports = generateId;
