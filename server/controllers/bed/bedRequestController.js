const asyncHandler = require('../../utils/asyncHandler');
const ApiResponse = require('../../utils/ApiResponse');
const ApiError = require('../../utils/ApiError');
const BedRequest = require('../../models/BedRequest');
const service = require('../../services/request/bedRequestService');
const { getPagination, buildPaginatedResponse } = require('../../utils/pagination');

const createBedRequest = asyncHandler(async (req, res) => {
  const request = await service.createRequest(req.user._id, req.body);
  res.status(201).json(new ApiResponse(201, { request }, 'Bed request submitted'));
});

const listMyRequests = asyncHandler(async (req, res) => {
  const { page, limit, skip } = getPagination(req.query);
  const [data, total] = await Promise.all([
    BedRequest.find({ patient: req.user._id }).sort({ createdAt: -1 }).skip(skip).limit(limit).populate('hospital', 'name city'),
    BedRequest.countDocuments({ patient: req.user._id }),
  ]);
  res.json(new ApiResponse(200, buildPaginatedResponse({ page, limit, total, data })));
});

const getRequestById = asyncHandler(async (req, res) => {
  const request = await BedRequest.findById(req.params.id).populate('hospital', 'name city').populate('allocatedBed');
  if (!request) throw ApiError.notFound('Bed request not found');
  const isOwner = String(request.patient) === String(req.user._id);
  const isStaff = ['ADMIN', 'HOSPITAL_STAFF'].includes(req.user.role);
  if (!isOwner && !isStaff) throw ApiError.forbidden();
  res.json(new ApiResponse(200, { request }));
});

const cancelRequest = asyncHandler(async (req, res) => {
  const request = await BedRequest.findOne({ _id: req.params.id, patient: req.user._id });
  if (!request) throw ApiError.notFound('Bed request not found');
  if (request.status !== 'PENDING') throw ApiError.badRequest('Only pending requests can be cancelled');
  request.status = 'CANCELLED';
  await request.save();
  res.json(new ApiResponse(200, { request }, 'Bed request cancelled'));
});

const listPendingRequests = asyncHandler(async (req, res) => {
  const { page, limit, skip } = getPagination(req.query);
  const filter = { status: 'PENDING' };
  if (req.query.hospital) filter.hospital = req.query.hospital;
  const [data, total] = await Promise.all([
    BedRequest.find(filter).sort({ isEmergency: -1, urgency: -1, createdAt: 1 }).skip(skip).limit(limit).populate('patient', 'name phone').populate('hospital', 'name'),
    BedRequest.countDocuments(filter),
  ]);
  res.json(new ApiResponse(200, buildPaginatedResponse({ page, limit, total, data })));
});

const approveRequest = asyncHandler(async (req, res) => {
  const request = await service.approveAndAllocate(req.params.id, req.user._id);
  res.json(new ApiResponse(200, { request }, 'Bed request approved and bed reserved'));
});

const rejectRequest = asyncHandler(async (req, res) => {
  const request = await service.rejectRequest(req.params.id, req.user._id, req.body.reason);
  res.json(new ApiResponse(200, { request }, 'Bed request rejected'));
});

const allocateRequest = asyncHandler(async (req, res) => {
  const request = await service.markAllocated(req.params.id);
  res.json(new ApiResponse(200, { request }, 'Patient checked in to allocated bed'));
});

module.exports = { createBedRequest, listMyRequests, listPendingRequests, getRequestById, cancelRequest, approveRequest, rejectRequest, allocateRequest };
