const { z } = require('zod');
const { BED_TYPES, BED_STATUSES } = require('../constants/bedStatuses');

const createBedSchema = z.object({
  hospital: z.string().min(1),
  bedNumber: z.string().trim().min(1),
  bedType: z.enum(BED_TYPES),
  floor: z.string().optional(),
  ward: z.string().optional(),
  dailyRate: z.number().nonnegative().optional(),
});

const updateBedStatusSchema = z.object({ status: z.enum(BED_STATUSES) });

module.exports = { createBedSchema, updateBedStatusSchema };
