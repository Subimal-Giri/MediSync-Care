const asyncHandler = require('../../utils/asyncHandler');
const ApiResponse = require('../../utils/ApiResponse');
const ApiError = require('../../utils/ApiError');
const BloodUnit = require('../../models/BloodUnit');
const { getPagination, buildPaginatedResponse } = require('../../utils/pagination');

const addBloodUnit = asyncHandler(async (req, res) => {
  const unit = await BloodUnit.create({ ...req.body, verifiedBy: req.user._id });
  res.status(201).json(new ApiResponse(201, { unit }, 'Blood unit added'));
});

const updateBloodUnit = asyncHandler(async (req, res) => {
  const unit = await BloodUnit.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!unit) throw ApiError.notFound('Blood unit not found');
  res.json(new ApiResponse(200, { unit }, 'Blood unit updated'));
});

const deleteBloodUnit = asyncHandler(async (req, res) => {
  const unit = await BloodUnit.findByIdAndUpdate(req.params.id, { status: 'DISCARDED' }, { new: true });
  if (!unit) throw ApiError.notFound('Blood unit not found');
  res.json(new ApiResponse(200, { unit }, 'Blood unit discarded'));
});

const listBloodUnits = asyncHandler(async (req, res) => {
  const { page, limit, skip } = getPagination(req.query);
  const filter = {};
  if (req.query.hospital) filter.hospital = req.query.hospital;
  if (req.query.bloodGroup) filter.bloodGroup = req.query.bloodGroup;
  if (req.query.status) filter.status = req.query.status;

  const [data, total] = await Promise.all([
    BloodUnit.find(filter).sort({ expiryDate: 1 }).skip(skip).limit(limit),
    BloodUnit.countDocuments(filter),
  ]);
  res.json(new ApiResponse(200, buildPaginatedResponse({ page, limit, total, data })));
});

const listExpiringUnits = asyncHandler(async (req, res) => {
  const days = Number(req.query.days || 7);
  const threshold = new Date();
  threshold.setDate(threshold.getDate() + days);
  const units = await BloodUnit.find({ status: 'AVAILABLE', expiryDate: { $lte: threshold } }).sort({ expiryDate: 1 });
  res.json(new ApiResponse(200, { units }));
});

module.exports = { addBloodUnit, updateBloodUnit, deleteBloodUnit, listBloodUnits, listExpiringUnits };
