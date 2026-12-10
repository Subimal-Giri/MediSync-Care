const { rankHospitals } = require('../blood/bloodMatchingService');

// Emergency workflow (spec section 25): given a location and a requirement
// type, rank nearby hospitals with the intelligent matching algorithm and
// return the top options for immediate action.
async function findEmergencyOptions({ origin, requirementType, bedType, bloodGroup }) {
  const wantsBeds = requirementType === 'ICU_BED' || requirementType === 'EMERGENCY_BED' || requirementType === 'BED_AND_BLOOD';
  const wantsBlood = requirementType === 'BLOOD' || requirementType === 'BED_AND_BLOOD';

  const effectiveBedType = requirementType === 'ICU_BED' ? 'ICU' : requirementType === 'EMERGENCY_BED' ? 'EMERGENCY' : bedType;

  return rankHospitals({
    origin,
    bedType: wantsBeds ? effectiveBedType : undefined,
    bloodGroup: wantsBlood ? bloodGroup : undefined,
    maxDistanceKm: 50,
    limit: 5,
  });
}

module.exports = { findEmergencyOptions };
