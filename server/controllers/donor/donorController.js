const asyncHandler = require('../../utils/asyncHandler');
const ApiResponse = require('../../utils/ApiResponse');
const donorService = require('../../services/donor/donorService');

const getMyProfile = asyncHandler(async (req, res) => {
  const profile = await donorService.getProfile(req.user._id);
  res.json(new ApiResponse(200, { profile }));
});

const upsertMyProfile = asyncHandler(async (req, res) => {
  const profile = await donorService.upsertProfile(req.user._id, req.body);
  res.json(new ApiResponse(200, { profile }, 'Donor profile saved'));
});

module.exports = { getMyProfile, upsertMyProfile };
