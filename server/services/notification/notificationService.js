const Notification = require('../../models/Notification');

// getIO is set at server startup (see sockets/socket.js) to avoid a require
// cycle between the socket layer and every service that wants to notify.
let ioGetter = () => null;
function registerIO(getter) {
  ioGetter = getter;
}

// Shared accessor so any service (bed, blood, request...) can emit
// room-scoped real-time events without importing the whole socket module
// and risking a require cycle.
function getIO() {
  return ioGetter();
}

async function notifyUser(userId, { type, title, message, relatedEntity }) {
  const notification = await Notification.create({ user: userId, type, title, message, relatedEntity });

  const io = ioGetter();
  if (io) {
    io.to(`user:${userId}`).emit('notification:new', notification);
  }
  return notification;
}

async function notifyRole(role, payload) {
  const io = ioGetter();
  if (io) io.to(`role:${role}`).emit('notification:broadcast', payload);
}

async function listForUser(userId, { page, limit, skip }) {
  const [data, total, unread] = await Promise.all([
    Notification.find({ user: userId }).sort({ createdAt: -1 }).skip(skip).limit(limit),
    Notification.countDocuments({ user: userId }),
    Notification.countDocuments({ user: userId, isRead: false }),
  ]);
  return { data, total, unread };
}

async function markRead(userId, notificationId) {
  return Notification.findOneAndUpdate({ _id: notificationId, user: userId }, { isRead: true }, { new: true });
}

async function markAllRead(userId) {
  await Notification.updateMany({ user: userId, isRead: false }, { isRead: true });
}

module.exports = { registerIO, getIO, notifyUser, notifyRole, listForUser, markRead, markAllRead };
