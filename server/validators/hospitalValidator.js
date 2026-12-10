const { z } = require('zod');

const createHospitalSchema = z.object({
  name: z.string().trim().min(2),
  registrationNumber: z.string().trim().optional(),
  phone: z.string().trim().optional(),
  email: z.string().trim().email().optional(),
  address: z.string().trim().min(3),
  city: z.string().trim().min(2),
  longitude: z.number().min(-180).max(180),
  latitude: z.number().min(-90).max(90),
});

module.exports = { createHospitalSchema };
