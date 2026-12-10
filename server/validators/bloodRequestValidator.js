const { z } = require('zod');
const { BLOOD_GROUPS } = require('../constants/bloodGroups');
const { URGENCY_LEVELS } = require('../constants/requestStatuses');

const createBloodRequestSchema = z.object({
  hospital: z.string().min(1),
  bloodGroup: z.enum(BLOOD_GROUPS),
  unitsRequired: z.number().int().positive().max(50),
  urgency: z.enum(URGENCY_LEVELS).default('MEDIUM'),
  reason: z.string().trim().min(3).max(500),
  requiredDate: z.coerce.date(),
  doctorReference: z.string().trim().max(200).optional(),
  emergencyContact: z.object({ name: z.string().trim(), phone: z.string().trim() }).optional(),
});

module.exports = { createBloodRequestSchema };
