const jwt = require('jsonwebtoken');
const asyncHandler = require('../../utils/asyncHandler');
const ApiResponse = require('../../utils/ApiResponse');
const ApiError = require('../../utils/ApiError');
const config = require('../../config/env');
const User = require('../../models/User');
const { sanitizeUser } = require('../../utils/sanitizeData');

const getMe = asyncHandler(async (req, res) => {
  res.json(new ApiResponse(200, { user: sanitizeUser(req.user) }));
});

const verifyEmail = asyncHandler(async (req, res) => {
  const { token } = req.query;
  let payload;
  try {
    payload = jwt.verify(token, config.jwt.accessSecret);
    if (payload.purpose !== 'email_verify') throw new Error('bad purpose');
  } catch {
    throw ApiError.badRequest('Invalid or expired verification link');
  }
  await User.findByIdAndUpdate(payload.sub, { isVerified: true });
  res.json(new ApiResponse(200, null, 'Email verified successfully'));
});

module.exports = { getMe, verifyEmail };
