const { z } = require('zod');
const { BLOOD_GROUPS } = require('../constants/bloodGroups');

const upsertDonorProfileSchema = z.object({
  bloodGroup: z.enum(BLOOD_GROUPS),
  dateOfBirth: z.coerce.date(),
  gender: z.enum(['MALE', 'FEMALE', 'OTHER']),
  weight: z.number().positive().optional(),
  address: z.string().optional(),
  longitude: z.number().min(-180).max(180).optional(),
  latitude: z.number().min(-90).max(90).optional(),
});

module.exports = { upsertDonorProfileSchema };
