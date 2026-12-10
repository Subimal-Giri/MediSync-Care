const { Server } = require('socket.io');
const jwt = require('jsonwebtoken');
const config = require('../config/env');
const User = require('../models/User');
const notificationService = require('../services/notification/notificationService');
const logger = require('../utils/logger');

function initSocket(httpServer) {
  const io = new Server(httpServer, {
    cors: { origin: config.clientUrl, credentials: true },
  });

  // Authenticate the socket handshake with the same JWT used for REST calls.
  io.use(async (socket, next) => {
    try {
      const token = socket.handshake.auth?.token;
      if (!token) return next(); // allow anonymous sockets for public availability boards
      const payload = jwt.verify(token, config.jwt.accessSecret);
      const user = await User.findById(payload.sub);
      if (user) {
        socket.user = user;
      }
      next();
    } catch {
      next(); // fall back to anonymous rather than hard-rejecting the connection
    }
  });

  io.on('connection', (socket) => {
    if (socket.user) {
      socket.join(`user:${socket.user._id}`);
      socket.join(`role:${socket.user.role}`);
      logger.info(`Socket connected: user=${socket.user._id} role=${socket.user.role}`);
    } else {
      logger.info(`Socket connected: anonymous ${socket.id}`);
    }

    // Clients can join a hospital "room" to receive that hospital's live
    // bed/blood updates (used by public availability boards + dashboards).
    socket.on('hospital:subscribe', (hospitalId) => {
      if (hospitalId) socket.join(`hospital:${hospitalId}`);
    });
    socket.on('hospital:unsubscribe', (hospitalId) => {
      if (hospitalId) socket.leave(`hospital:${hospitalId}`);
    });

    socket.on('disconnect', () => {
      logger.info(`Socket disconnected: ${socket.id}`);
    });
  });

  notificationService.registerIO(() => io);
  require('./bedSocket').register(io);
  require('./bloodSocket').register(io);

  return io;
}

module.exports = initSocket;
