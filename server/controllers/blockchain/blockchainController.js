const asyncHandler = require('../../utils/asyncHandler');
const ApiResponse = require('../../utils/ApiResponse');
const ApiError = require('../../utils/ApiError');
const transactionService = require('../../services/blockchain/transactionService');
const { verifyChain } = require('../../services/blockchain/blockchainService');
const { getPagination, buildPaginatedResponse } = require('../../utils/pagination');

const listEvents = asyncHandler(async (req, res) => {
  const { page, limit, skip } = getPagination(req.query);
  const { data, total } = await transactionService.list({ page, limit, skip });
  res.json(new ApiResponse(200, buildPaginatedResponse({ page, limit, total, data })));
});

const getEventById = asyncHandler(async (req, res) => {
  const tx = await transactionService.getById(req.params.id);
  if (!tx) throw ApiError.notFound('Blockchain event not found');
  res.json(new ApiResponse(200, { transaction: tx }));
});

const verifyEvent = asyncHandler(async (req, res) => {
  const tx = await transactionService.getById(req.params.id);
  if (!tx) throw ApiError.notFound('Blockchain event not found');
  const result = await verifyChain();
  res.json(new ApiResponse(200, { transaction: tx, chainIntegrity: result }));
});

const getByHash = asyncHandler(async (req, res) => {
  const tx = await transactionService.getByHash(req.params.hash);
  if (!tx) throw ApiError.notFound('No transaction found for that hash');
  res.json(new ApiResponse(200, { transaction: tx }));
});

module.exports = { listEvents, getEventById, verifyEvent, getByHash };
