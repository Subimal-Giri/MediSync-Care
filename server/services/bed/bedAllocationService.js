// Thin re-export kept for parity with the folder structure in the spec;
// actual allocation transaction logic lives in services/request/bedRequestService.js
// so approval + allocation stay atomic with the request state machine.
module.exports = require('../request/bedRequestService');
