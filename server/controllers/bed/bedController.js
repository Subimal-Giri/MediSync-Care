const asyncHandler = require('../../utils/asyncHandler');
const ApiResponse = require('../../utils/ApiResponse');
const ApiError = require('../../utils/ApiError');
const Bed = require('../../models/Bed');
const bedService = require('../../services/bed/bedService');
const { getPagination, buildPaginatedResponse } = require('../../utils/pagination');
const { getIO } = require('../../services/notification/notificationService');
const { EVENTS } = require('../../sockets/bedSocket');

const listBeds = asyncHandler(async (req, res) => {
  const { page, limit, skip } = getPagination(req.query);
  const filter = {};
  if (req.query.hospital) filter.hospital = req.query.hospital;
  if (req.query.status) filter.status = req.query.status;
  if (req.query.bedType) filter.bedType = req.query.bedType;
  const [data, total] = await Promise.all([
    Bed.find(filter).populate('hospital', 'name city').sort({ bedType: 1 }).skip(skip).limit(limit),
    Bed.countDocuments(filter),
  ]);
  res.json(new ApiResponse(200, buildPaginatedResponse({ page, limit, total, data })));
});

const listAvailableBeds = asyncHandler(async (req, res) => {
  const filter = { status: 'AVAILABLE' };
  if (req.query.hospital) filter.hospital = req.query.hospital;
  if (req.query.bedType) filter.bedType = req.query.bedType;
  const beds = await Bed.find(filter).populate('hospital', 'name city');
  res.json(new ApiResponse(200, { beds }));
});

const listByHospital = asyncHandler(async (req, res) => {
  const beds = await bedService.listByHospital(req.params.hospitalId);
  res.json(new ApiResponse(200, { beds }));
});

const getBedById = asyncHandler(async (req, res) => {
  const bed = await Bed.findById(req.params.id).populate('hospital', 'name city');
  if (!bed) throw ApiError.notFound('Bed not found');
  res.json(new ApiResponse(200, { bed }));
});

const createBed = asyncHandler(async (req, res) => {
  const bed = await bedService.createBed(req.body);
  const io = getIO();
  if (io) io.to(`hospital:${bed.hospital}`).emit(EVENTS.CREATED, bed);
  res.status(201).json(new ApiResponse(201, { bed }, 'Bed created'));
});

const updateBed = asyncHandler(async (req, res) => {
  const bed = await Bed.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!bed) throw ApiError.notFound('Bed not found');
  res.json(new ApiResponse(200, { bed }, 'Bed updated'));
});

const deleteBed = asyncHandler(async (req, res) => {
  const bed = await Bed.findByIdAndDelete(req.params.id);
  if (!bed) throw ApiError.notFound('Bed not found');
  res.json(new ApiResponse(200, null, 'Bed removed'));
});

const STATUS_EVENT = {
  AVAILABLE: EVENTS.RELEASED,
  RESERVED: EVENTS.RESERVED,
  OCCUPIED: EVENTS.OCCUPIED,
};

const updateBedStatus = asyncHandler(async (req, res) => {
  const bed = await bedService.updateStatus(req.params.id, req.body.status);
  if (!bed) throw ApiError.notFound('Bed not found');

  const io = getIO();
  const eventName = STATUS_EVENT[bed.status] || EVENTS.UPDATED;
  if (io) io.to(`hospital:${bed.hospital}`).emit(eventName, { bedId: bed._id, hospital: bed.hospital, status: bed.status });

  res.json(new ApiResponse(200, { bed }, 'Bed status updated'));
});

module.exports = {
  listBeds, listAvailableBeds, listByHospital, getBedById, createBed, updateBed, deleteBed, updateBedStatus,
};
