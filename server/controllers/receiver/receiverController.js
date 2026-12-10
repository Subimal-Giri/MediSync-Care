const asyncHandler = require('../../utils/asyncHandler');
const ApiResponse = require('../../utils/ApiResponse');
const receiverService = require('../../services/receiver/receiverService');

const getMyProfile = asyncHandler(async (req, res) => {
  const profile = await receiverService.getProfile(req.user._id);
  res.json(new ApiResponse(200, { profile }));
});

const upsertMyProfile = asyncHandler(async (req, res) => {
  const profile = await receiverService.upsertProfile(req.user._id, req.body);
  res.json(new ApiResponse(200, { profile }, 'Receiver profile saved'));
});

module.exports = { getMyProfile, upsertMyProfile };
