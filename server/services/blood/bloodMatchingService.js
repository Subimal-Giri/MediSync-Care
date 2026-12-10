const Hospital = require('../../models/Hospital');
const Bed = require('../../models/Bed');
const BloodInventory = require('../../models/BloodInventory');
const { haversineKm } = require('../hospital/hospitalService');

/**
 * Intelligent Hospital Matching (spec section 23).
 *
 * Hospital Score = distanceScore + bedScore + bloodScore + emergencyBonus
 * Each sub-score is normalized to 0-100 before weighting, so the final
 * match score is always presentable as a 0-100% "Match Score".
 *
 * Weights are deliberately simple/explainable (not a black box) because
 * this is being surfaced directly to patients on the Emergency screen:
 *   distance  35%   - closer is better, floors out past 25km
 *   beds      30%   - more available beds of the requested type = better
 *   blood     25%   - more available units of the requested group = better
 *   emergency 10%   - flat bonus if hospital has an active emergency ward / ICU capacity
 */
const WEIGHTS = { distance: 0.35, beds: 0.30, blood: 0.25, emergency: 0.10 };
const MAX_DISTANCE_KM = 25;

function scoreDistance(distanceKm) {
  if (distanceKm >= MAX_DISTANCE_KM) return 0;
  return Math.round((1 - distanceKm / MAX_DISTANCE_KM) * 100);
}

function scoreAvailability(count, cap = 10) {
  return Math.round(Math.min(count, cap) / cap * 100);
}

/**
 * @param {Object} params
 * @param {[number, number]} params.origin [longitude, latitude] of the patient
 * @param {string} [params.bedType]
 * @param {string} [params.bloodGroup]
 * @param {number} [params.maxDistanceKm]
 * @param {number} [params.limit]
 */
async function rankHospitals({ origin, bedType, bloodGroup, maxDistanceKm = MAX_DISTANCE_KM, limit = 10 }) {
  const hospitals = await Hospital.find({
    isActive: true,
    location: {
      $near: {
        $geometry: { type: 'Point', coordinates: origin },
        $maxDistance: maxDistanceKm * 1000,
      },
    },
  }).limit(50);

  const results = await Promise.all(
    hospitals.map(async (hospital) => {
      const distanceKm = haversineKm(origin, hospital.location.coordinates);

      const bedFilter = { hospital: hospital._id, status: 'AVAILABLE' };
      if (bedType) bedFilter.bedType = bedType;
      const availableBeds = await Bed.countDocuments(bedFilter);
      const icuBeds = await Bed.countDocuments({ hospital: hospital._id, status: 'AVAILABLE', bedType: 'ICU' });

      let availableBlood = 0;
      if (bloodGroup) {
        const inv = await BloodInventory.findOne({ hospital: hospital._id, bloodGroup });
        availableBlood = inv ? inv.unitsAvailable : 0;
      }

      const distanceScore = scoreDistance(distanceKm);
      const bedScore = scoreAvailability(availableBeds, 15);
      const bloodScore = bloodGroup ? scoreAvailability(availableBlood, 15) : 50;
      const emergencyBonus = icuBeds > 0 ? 100 : 0;

      const matchScore = Math.round(
        distanceScore * WEIGHTS.distance +
        bedScore * WEIGHTS.beds +
        bloodScore * WEIGHTS.blood +
        emergencyBonus * WEIGHTS.emergency
      );

      return {
        hospital: {
          id: hospital._id,
          name: hospital.name,
          address: hospital.address,
          city: hospital.city,
          coordinates: hospital.location.coordinates,
        },
        distanceKm: Math.round(distanceKm * 10) / 10,
        availableBeds,
        icuBeds,
        availableBlood: bloodGroup ? availableBlood : undefined,
        matchScore,
      };
    })
  );

  return results.sort((a, b) => b.matchScore - a.matchScore).slice(0, limit);
}

module.exports = { rankHospitals, scoreDistance, scoreAvailability };
