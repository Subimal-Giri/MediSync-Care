const asyncHandler = require('../../utils/asyncHandler');
const ApiResponse = require('../../utils/ApiResponse');
const ApiError = require('../../utils/ApiError');
const User = require('../../models/User');
const { sanitizeUser } = require('../../utils/sanitizeData');

const updateMe = asyncHandler(async (req, res) => {
  const { longitude, latitude, ...rest } = req.body;
  const update = { ...rest };
  if (longitude !== undefined && latitude !== undefined) {
    update.location = { type: 'Point', coordinates: [longitude, latitude] };
  }
  const user = await User.findByIdAndUpdate(req.user._id, update, { new: true });
  res.json(new ApiResponse(200, { user: sanitizeUser(user) }, 'Profile updated'));
});

const getUserById = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id);
  if (!user) throw ApiError.notFound('User not found');
  res.json(new ApiResponse(200, { user: sanitizeUser(user) }));
});

module.exports = { updateMe, getUserById };
