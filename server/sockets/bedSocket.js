// Emits bed:created / bed:updated / bed:reserved / bed:released / bed:occupied
// Called from bed controllers/services after a successful DB write.
function register(io) {
  // Placeholder hook point: controllers call io.to(`hospital:<id>`).emit(...)
  // directly (see bedController.updateBedStatus) to keep write-path latency
  // low. This module exists so all bed:* event names are defined in one
  // place and importable by both server and client code/tests.
}

const EVENTS = Object.freeze({
  CREATED: 'bed:created',
  UPDATED: 'bed:updated',
  RESERVED: 'bed:reserved',
  RELEASED: 'bed:released',
  OCCUPIED: 'bed:occupied',
});

module.exports = { register, EVENTS };
