const { z } = require('zod');
const { BLOOD_GROUPS } = require('../constants/bloodGroups');

const createDonationSchema = z.object({
  hospital: z.string().min(1),
  bloodGroup: z.enum(BLOOD_GROUPS),
  donationDate: z.coerce.date(),
  donationType: z.enum(['WHOLE_BLOOD', 'PLASMA', 'PLATELETS']).default('WHOLE_BLOOD'),
  screeningAnswers: z.object({
    recentFever: z.boolean().default(false),
    recentSurgery: z.boolean().default(false),
    takingMedication: z.boolean().default(false),
    recentTattooOrPiercing: z.boolean().default(false),
    chronicCondition: z.boolean().default(false),
    weightKg: z.number().positive().optional(),
    hemoglobinLevel: z.number().positive().optional(),
  }),
  declarationConfirmed: z.literal(true, {
    errorMap: () => ({ message: 'You must confirm the declaration to submit a donation request' }),
  }),
});

const reviewDonationSchema = z.object({
  staffNotes: z.string().max(1000).optional(),
  eligibilityStatus: z.enum(['ELIGIBLE', 'INELIGIBLE']),
});

module.exports = { createDonationSchema, reviewDonationSchema };
