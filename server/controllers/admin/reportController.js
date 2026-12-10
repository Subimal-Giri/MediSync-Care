const asyncHandler = require('../../utils/asyncHandler');
const ApiResponse = require('../../utils/ApiResponse');
const reportService = require('../../services/report/reportService');

const bedReport = asyncHandler(async (req, res) => {
  const data = await reportService.bedOccupancyByType();
  res.json(new ApiResponse(200, { data }));
});

const bloodReport = asyncHandler(async (req, res) => {
  const data = await reportService.bloodInventoryByGroup();
  res.json(new ApiResponse(200, { data }));
});

const donationReport = asyncHandler(async (req, res) => {
  const data = await reportService.requestTrends(30);
  res.json(new ApiResponse(200, { data: data.blood }));
});

const requestReport = asyncHandler(async (req, res) => {
  const data = await reportService.requestTrends(Number(req.query.days) || 30);
  res.json(new ApiResponse(200, { data }));
});

module.exports = { bedReport, bloodReport, donationReport, requestReport };
