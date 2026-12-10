const { z } = require('zod');
const { BLOOD_GROUPS } = require('../constants/bloodGroups');

const addBloodUnitSchema = z.object({
  hospital: z.string().min(1),
  bloodGroup: z.enum(BLOOD_GROUPS),
  collectionDate: z.coerce.date(),
  expiryDate: z.coerce.date(),
  storageLocation: z.string().optional(),
  donation: z.string().min(1),
  donor: z.string().min(1),
});

module.exports = { addBloodUnitSchema };
