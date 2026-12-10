const asyncHandler = require('../../utils/asyncHandler');
const ApiResponse = require('../../utils/ApiResponse');
const AuditLog = require('../../models/AuditLog');
const { getPagination, buildPaginatedResponse } = require('../../utils/pagination');

const listActivity = asyncHandler(async (req, res) => {
  const { page, limit, skip } = getPagination(req.query);
  const [data, total] = await Promise.all([
    AuditLog.find().sort({ createdAt: -1 }).skip(skip).limit(limit).populate('performedBy', 'name role'),
    AuditLog.countDocuments(),
  ]);
  res.json(new ApiResponse(200, buildPaginatedResponse({ page, limit, total, data })));
});

module.exports = { listActivity };
