const crypto = require('crypto');

// Canonicalize an object (sorted keys) before hashing so the same logical
// event always produces the same hash regardless of key order.
function canonicalize(obj) {
  if (obj === null || typeof obj !== 'object') return JSON.stringify(obj);
  if (Array.isArray(obj)) return `[${obj.map(canonicalize).join(',')}]`;
  const keys = Object.keys(obj).sort();
  return `{${keys.map((k) => `"${k}":${canonicalize(obj[k])}`).join(',')}}`;
}

function sha256(input) {
  return crypto.createHash('sha256').update(input).digest('hex');
}

function hashPayload(payload) {
  return sha256(canonicalize(payload));
}

module.exports = { canonicalize, sha256, hashPayload };
