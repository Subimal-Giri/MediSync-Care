const jwt = require('jsonwebtoken');
const asyncHandler = require('../../utils/asyncHandler');
const ApiResponse = require('../../utils/ApiResponse');
const ApiError = require('../../utils/ApiError');
const config = require('../../config/env');
const User = require('../../models/User');
const { verifyRefreshTokenRecord, rotateRefreshToken } = require('../../services/auth/tokenService');

const refresh = asyncHandler(async (req, res) => {
  const token = req.cookies?.refreshToken;
  if (!token) throw ApiError.unauthorized('Refresh token missing');

  let payload;
  try {
    payload = jwt.verify(token, config.jwt.refreshSecret);
  } catch {
    throw ApiError.unauthorized('Invalid or expired refresh token');
  }

  const record = await verifyRefreshTokenRecord(token);
  if (!record) throw ApiError.unauthorized('Refresh token has been revoked or expired');

  const user = await User.findById(payload.sub);
  if (!user || !user.isActive) throw ApiError.unauthorized('Account not found or deactivated');

  const { accessToken, refreshToken } = await rotateRefreshToken(token, user, {
    userAgent: req.headers['user-agent'],
    ip: req.ip,
  });

  res.cookie('refreshToken', refreshToken, require('../../config/cookie').refreshTokenCookie);
  res.json(new ApiResponse(200, { accessToken }, 'Token refreshed'));
});

module.exports = refresh;
