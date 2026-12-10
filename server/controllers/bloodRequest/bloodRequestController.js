const asyncHandler = require('../../utils/asyncHandler');
const ApiResponse = require('../../utils/ApiResponse');
const ApiError = require('../../utils/ApiError');
const BloodRequest = require('../../models/BloodRequest');
const service = require('../../services/request/bloodRequestService');
const { getPagination, buildPaginatedResponse } = require('../../utils/pagination');

const createBloodRequest = asyncHandler(async (req, res) => {
  const request = await service.createRequest(req.user._id, req.body);
  res.status(201).json(new ApiResponse(201, { request }, 'Blood request submitted'));
});

const listMyRequests = asyncHandler(async (req, res) => {
  const { page, limit, skip } = getPagination(req.query);
  const [data, total] = await Promise.all([
    BloodRequest.find({ receiver: req.user._id }).sort({ createdAt: -1 }).skip(skip).limit(limit).populate('hospital', 'name city'),
    BloodRequest.countDocuments({ receiver: req.user._id }),
  ]);
  res.json(new ApiResponse(200, buildPaginatedResponse({ page, limit, total, data })));
});

const getRequestById = asyncHandler(async (req, res) => {
  const request = await BloodRequest.findById(req.params.id).populate('hospital', 'name city address');
  if (!request) throw ApiError.notFound('Blood request not found');
  const isOwner = String(request.receiver) === String(req.user._id);
  const isStaff = ['ADMIN', 'BLOOD_STAFF'].includes(req.user.role);
  if (!isOwner && !isStaff) throw ApiError.forbidden();
  res.json(new ApiResponse(200, { request }));
});

const cancelRequest = asyncHandler(async (req, res) => {
  const request = await BloodRequest.findOne({ _id: req.params.id, receiver: req.user._id });
  if (!request) throw ApiError.notFound('Blood request not found');
  if (!['PENDING'].includes(request.status)) throw ApiError.badRequest('Only pending requests can be cancelled');
  request.status = 'CANCELLED';
  await request.save();
  res.json(new ApiResponse(200, { request }, 'Blood request cancelled'));
});

const listPendingRequests = asyncHandler(async (req, res) => {
  const { page, limit, skip } = getPagination(req.query);
  const filter = { status: 'PENDING' };
  const [data, total] = await Promise.all([
    BloodRequest.find(filter).sort({ urgency: -1, createdAt: 1 }).skip(skip).limit(limit).populate('receiver', 'name phone').populate('hospital', 'name'),
    BloodRequest.countDocuments(filter),
  ]);
  res.json(new ApiResponse(200, buildPaginatedResponse({ page, limit, total, data })));
});

const approveRequest = asyncHandler(async (req, res) => {
  const request = await service.approveRequest(req.params.id, req.user._id);
  res.json(new ApiResponse(200, { request }, 'Blood request approved and units reserved'));
});

const rejectRequest = asyncHandler(async (req, res) => {
  const request = await service.rejectRequest(req.params.id, req.user._id, req.body.reason);
  res.json(new ApiResponse(200, { request }, 'Blood request rejected'));
});

const fulfillRequest = asyncHandler(async (req, res) => {
  const request = await service.fulfillRequest(req.params.id, req.user._id);
  res.json(new ApiResponse(200, { request }, 'Blood request fulfilled'));
});

module.exports = {
  createBloodRequest, listMyRequests, getRequestById, cancelRequest,
  listPendingRequests, approveRequest, rejectRequest, fulfillRequest,
};
