// Strips fields that should never be echoed back to a client.
function sanitizeUser(userDoc) {
  if (!userDoc) return userDoc;
  const obj = typeof userDoc.toObject === 'function' ? userDoc.toObject() : { ...userDoc };
  delete obj.password;
  delete obj.__v;
  return obj;
}

module.exports = { sanitizeUser };
