const { z } = require('zod');
const { BLOOD_GROUPS } = require('../constants/bloodGroups');

const upsertReceiverProfileSchema = z.object({
  bloodGroup: z.enum(BLOOD_GROUPS).optional(),
  emergencyContact: z.object({
    name: z.string().trim(),
    phone: z.string().trim(),
    relation: z.string().trim().optional(),
  }).optional(),
  address: z.string().optional(),
  longitude: z.number().min(-180).max(180).optional(),
  latitude: z.number().min(-90).max(90).optional(),
});

module.exports = { upsertReceiverProfileSchema };
