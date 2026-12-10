const asyncHandler = require('../../utils/asyncHandler');
const ApiResponse = require('../../utils/ApiResponse');
const { revokeRefreshToken } = require('../../services/auth/tokenService');

const logout = asyncHandler(async (req, res) => {
  const token = req.cookies?.refreshToken;
  if (token) await revokeRefreshToken(token);
  res.clearCookie('refreshToken', { path: '/api/v1/auth' });
  res.json(new ApiResponse(200, null, 'Logged out successfully'));
});

module.exports = logout;
