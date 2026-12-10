const asyncHandler = require('../../utils/asyncHandler');
const ApiResponse = require('../../utils/ApiResponse');
const ApiError = require('../../utils/ApiError');
const User = require('../../models/User');
const { sanitizeUser } = require('../../utils/sanitizeData');
const { getPagination, buildPaginatedResponse } = require('../../utils/pagination');

const listUsers = asyncHandler(async (req, res) => {
  const { page, limit, skip } = getPagination(req.query);
  const filter = {};
  if (req.query.role) filter.role = req.query.role;
  if (req.query.search) filter.$or = [
    { name: new RegExp(req.query.search, 'i') },
    { email: new RegExp(req.query.search, 'i') },
  ];
  const [data, total] = await Promise.all([
    User.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit),
    User.countDocuments(filter),
  ]);
  res.json(new ApiResponse(200, buildPaginatedResponse({ page, limit, total, data: data.map(sanitizeUser) })));
});

const updateUser = asyncHandler(async (req, res) => {
  const user = await User.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!user) throw ApiError.notFound('User not found');
  res.json(new ApiResponse(200, { user: sanitizeUser(user) }, 'User updated'));
});

const deactivateUser = asyncHandler(async (req, res) => {
  const user = await User.findByIdAndUpdate(req.params.id, { isActive: false }, { new: true });
  if (!user) throw ApiError.notFound('User not found');
  res.json(new ApiResponse(200, null, 'User deactivated'));
});

module.exports = { listUsers, updateUser, deactivateUser };
