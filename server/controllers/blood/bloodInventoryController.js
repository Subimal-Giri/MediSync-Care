const asyncHandler = require('../../utils/asyncHandler');
const ApiResponse = require('../../utils/ApiResponse');
const ApiError = require('../../utils/ApiError');
const inventoryService = require('../../services/blood/bloodInventoryService');
const { rankHospitals } = require('../../services/blood/bloodMatchingService');

const getAvailability = asyncHandler(async (req, res) => {
  const { hospital, bloodGroup } = req.query;
  const data = await inventoryService.getAvailability({ hospital, bloodGroup });
  res.json(new ApiResponse(200, { inventory: data }));
});

const getByGroup = asyncHandler(async (req, res) => {
  const { bloodGroup } = req.params;
  const data = await inventoryService.getAvailability({ bloodGroup });
  res.json(new ApiResponse(200, { bloodGroup, inventory: data }));
});

const getInventory = asyncHandler(async (req, res) => {
  const data = await inventoryService.getAvailability({ hospital: req.query.hospital });
  res.json(new ApiResponse(200, { inventory: data }));
});

const getLowStock = asyncHandler(async (req, res) => {
  const data = await inventoryService.getLowStock();
  res.json(new ApiResponse(200, { lowStock: data }));
});

// GET /api/v1/hospitals/nearby-blood?lng=..&lat=..&bloodGroup=O+
const searchNearbyByBlood = asyncHandler(async (req, res) => {
  const { lng, lat, bloodGroup, maxDistanceKm } = req.query;
  if (!lng || !lat) throw ApiError.badRequest('lng and lat query params are required');
  const results = await rankHospitals({
    origin: [Number(lng), Number(lat)],
    bloodGroup,
    maxDistanceKm: maxDistanceKm ? Number(maxDistanceKm) : undefined,
  });
  res.json(new ApiResponse(200, { results }));
});

module.exports = { getAvailability, getByGroup, getInventory, getLowStock, searchNearbyByBlood };
