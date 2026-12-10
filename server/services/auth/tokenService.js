const jwt = require('jsonwebtoken');
const crypto = require('crypto');
const config = require('../../config/env');
const RefreshToken = require('../../models/RefreshToken');

function signAccessToken(user) {
  return jwt.sign(
    { sub: user._id.toString(), role: user.role, userType: user.userType },
    config.jwt.accessSecret,
    { expiresIn: config.jwt.accessExpiresIn }
  );
}

function signRefreshToken(user) {
  return jwt.sign({ sub: user._id.toString() }, config.jwt.refreshSecret, {
    expiresIn: config.jwt.refreshExpiresIn,
  });
}

function hashToken(token) {
  return crypto.createHash('sha256').update(token).digest('hex');
}

async function issueTokenPair(user, meta = {}) {
  const accessToken = signAccessToken(user);
  const refreshToken = signRefreshToken(user);

  const decoded = jwt.decode(refreshToken);
  await RefreshToken.create({
    user: user._id,
    tokenHash: hashToken(refreshToken),
    expiresAt: new Date(decoded.exp * 1000),
    userAgent: meta.userAgent,
    ip: meta.ip,
  });

  return { accessToken, refreshToken };
}

async function rotateRefreshToken(oldToken, user, meta = {}) {
  await RefreshToken.updateOne({ tokenHash: hashToken(oldToken) }, { revoked: true });
  return issueTokenPair(user, meta);
}

async function revokeRefreshToken(token) {
  await RefreshToken.updateOne({ tokenHash: hashToken(token) }, { revoked: true });
}

async function verifyRefreshTokenRecord(token) {
  const record = await RefreshToken.findOne({ tokenHash: hashToken(token), revoked: false });
  if (!record || record.expiresAt < new Date()) return null;
  return record;
}

module.exports = {
  signAccessToken,
  signRefreshToken,
  issueTokenPair,
  rotateRefreshToken,
  revokeRefreshToken,
  verifyRefreshTokenRecord,
  hashToken,
};
