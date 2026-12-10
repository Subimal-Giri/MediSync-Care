const asyncHandler = require('../../utils/asyncHandler');
const ApiResponse = require('../../utils/ApiResponse');
const notificationService = require('../../services/notification/notificationService');
const { getPagination, buildPaginatedResponse } = require('../../utils/pagination');

const listMyNotifications = asyncHandler(async (req, res) => {
  const { page, limit, skip } = getPagination(req.query);
  const { data, total, unread } = await notificationService.listForUser(req.user._id, { page, limit, skip });
  res.json(new ApiResponse(200, { ...buildPaginatedResponse({ page, limit, total, data }), unread }));
});

const markAsRead = asyncHandler(async (req, res) => {
  const notification = await notificationService.markRead(req.user._id, req.params.id);
  res.json(new ApiResponse(200, { notification }));
});

const markAllAsRead = asyncHandler(async (req, res) => {
  await notificationService.markAllRead(req.user._id);
  res.json(new ApiResponse(200, null, 'All notifications marked as read'));
});

module.exports = { listMyNotifications, markAsRead, markAllAsRead };
