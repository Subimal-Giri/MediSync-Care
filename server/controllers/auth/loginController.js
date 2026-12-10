const asyncHandler = require('../../utils/asyncHandler');
const ApiResponse = require('../../utils/ApiResponse');
const ApiError = require('../../utils/ApiError');
const User = require('../../models/User');
const { issueTokenPair } = require('../../services/auth/tokenService');
const { sanitizeUser } = require('../../utils/sanitizeData');

const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email }).select('+password');
  if (!user || !(await user.comparePassword(password))) {
    throw ApiError.unauthorized('Invalid email or password');
  }
  if (!user.isActive) throw ApiError.forbidden('This account has been deactivated');

  user.lastLogin = new Date();
  await user.save();

  const { accessToken, refreshToken } = await issueTokenPair(user, {
    userAgent: req.headers['user-agent'],
    ip: req.ip,
  });

  res.cookie('refreshToken', refreshToken, require('../../config/cookie').refreshTokenCookie);
  res.json(new ApiResponse(200, { user: sanitizeUser(user), accessToken }, 'Logged in successfully'));
});

module.exports = login;
