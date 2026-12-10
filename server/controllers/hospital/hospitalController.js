const asyncHandler = require('../../utils/asyncHandler');
const ApiResponse = require('../../utils/ApiResponse');
const ApiError = require('../../utils/ApiError');
const Hospital = require('../../models/Hospital');
const hospitalService = require('../../services/hospital/hospitalService');
const { rankHospitals } = require('../../services/blood/bloodMatchingService');
const { findEmergencyOptions } = require('../../services/request/emergencyService');
const { getPagination, buildPaginatedResponse } = require('../../utils/pagination');

const listHospitals = asyncHandler(async (req, res) => {
  const { page, limit, skip } = getPagination(req.query);
  const filter = {};
  if (req.query.city) filter.city = new RegExp(req.query.city, 'i');
  const [data, total] = await Promise.all([
    Hospital.find(filter).sort({ name: 1 }).skip(skip).limit(limit),
    Hospital.countDocuments(filter),
  ]);
  res.json(new ApiResponse(200, buildPaginatedResponse({ page, limit, total, data })));
});

const getHospitalById = asyncHandler(async (req, res) => {
  const hospital = await Hospital.findById(req.params.id);
  if (!hospital) throw ApiError.notFound('Hospital not found');
  res.json(new ApiResponse(200, { hospital }));
});

// GET /api/v1/hospitals/nearby?lng=&lat=&bedType=&bloodGroup=
const getNearbyHospitals = asyncHandler(async (req, res) => {
  const { lng, lat, bedType, bloodGroup, maxDistanceKm } = req.query;
  if (!lng || !lat) throw ApiError.badRequest('lng and lat query params are required');

  const ranked = await rankHospitals({
    origin: [Number(lng), Number(lat)],
    bedType,
    bloodGroup,
    maxDistanceKm: maxDistanceKm ? Number(maxDistanceKm) : undefined,
  });
  res.json(new ApiResponse(200, { results: ranked }));
});

// POST /api/v1/emergency
const emergencySearch = asyncHandler(async (req, res) => {
  const { lng, lat, requirementType, bedType, bloodGroup } = req.body;
  if (!lng || !lat || !requirementType) throw ApiError.badRequest('lng, lat and requirementType are required');
  const results = await findEmergencyOptions({ origin: [Number(lng), Number(lat)], requirementType, bedType, bloodGroup });
  res.json(new ApiResponse(200, { results }, 'Nearby hospitals ranked by availability and distance'));
});

const createHospital = asyncHandler(async (req, res) => {
  const hospital = await hospitalService.createHospital(req.body, req.user._id);
  res.status(201).json(new ApiResponse(201, { hospital }, 'Hospital created'));
});

const updateHospital = asyncHandler(async (req, res) => {
  const hospital = await Hospital.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!hospital) throw ApiError.notFound('Hospital not found');
  res.json(new ApiResponse(200, { hospital }, 'Hospital updated'));
});

const deleteHospital = asyncHandler(async (req, res) => {
  const hospital = await Hospital.findByIdAndUpdate(req.params.id, { isActive: false }, { new: true });
  if (!hospital) throw ApiError.notFound('Hospital not found');
  res.json(new ApiResponse(200, null, 'Hospital deactivated'));
});

module.exports = {
  listHospitals, getHospitalById, getNearbyHospitals, emergencySearch,
  createHospital, updateHospital, deleteHospital,
};
