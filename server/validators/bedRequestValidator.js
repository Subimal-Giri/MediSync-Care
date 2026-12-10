const { z } = require('zod');
const { BED_TYPES } = require('../constants/bedStatuses');
const { URGENCY_LEVELS } = require('../constants/requestStatuses');

const createBedRequestSchema = z.object({
  hospital: z.string().min(1),
  bedType: z.enum(BED_TYPES),
  urgency: z.enum(URGENCY_LEVELS).default('MEDIUM'),
  reason: z.string().trim().min(3).max(500),
  requiredFrom: z.coerce.date(),
  isEmergency: z.boolean().default(false),
});

module.exports = { createBedRequestSchema };
