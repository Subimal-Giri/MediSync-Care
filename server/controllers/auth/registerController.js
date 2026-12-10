const asyncHandler = require('../../utils/asyncHandler');
const ApiResponse = require('../../utils/ApiResponse');
const ApiError = require('../../utils/ApiError');
const User = require('../../models/User');
const { issueTokenPair } = require('../../services/auth/tokenService');
const { sanitizeUser } = require('../../utils/sanitizeData');

const register = asyncHandler(async (req, res) => {
  const { name, email, password, phone, userType } = req.body;

  const existing = await User.findOne({ email });
  if (existing) throw ApiError.conflict('An account with this email already exists');

  const user = await User.create({ name, email, password, phone, userType: userType || null });
  const { accessToken, refreshToken } = await issueTokenPair(user, {
    userAgent: req.headers['user-agent'],
    ip: req.ip,
  });

  res.cookie('refreshToken', refreshToken, require('../../config/cookie').refreshTokenCookie);
  res
    .status(201)
    .json(new ApiResponse(201, { user: sanitizeUser(user), accessToken }, 'Account created successfully'));
});

module.exports = register;
