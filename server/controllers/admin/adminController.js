const asyncHandler = require('../../utils/asyncHandler');
const ApiResponse = require('../../utils/ApiResponse');
const reportService = require('../../services/report/reportService');

const getDashboard = asyncHandler(async (req, res) => {
  const summary = await reportService.dashboardSummary();
  res.json(new ApiResponse(200, { summary }));
});

module.exports = { getDashboard };
