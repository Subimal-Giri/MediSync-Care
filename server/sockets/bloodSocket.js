// Emits blood:added / blood:updated / blood:reserved / blood:issued / blood:expired
function register(io) {
  // See bedSocket.js comment - emission happens at the call sites that
  // already have the changed document in hand (bloodUnitService, etc.).
}

const EVENTS = Object.freeze({
  ADDED: 'blood:added',
  UPDATED: 'blood:updated',
  RESERVED: 'blood:reserved',
  ISSUED: 'blood:issued',
  EXPIRED: 'blood:expired',
});

module.exports = { register, EVENTS };
