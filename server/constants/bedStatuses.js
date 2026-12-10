const BED_TYPES = Object.freeze([
  'GENERAL', 'ICU', 'NICU', 'EMERGENCY', 'PRIVATE', 'SEMI_PRIVATE', 'ISOLATION',
]);

const BED_STATUSES = Object.freeze([
  'AVAILABLE', 'RESERVED', 'OCCUPIED', 'MAINTENANCE', 'OUT_OF_SERVICE',
]);

module.exports = { BED_TYPES, BED_STATUSES };
