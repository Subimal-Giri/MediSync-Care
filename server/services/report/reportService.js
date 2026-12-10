const User = require('../../models/User');
const Hospital = require('../../models/Hospital');
const Bed = require('../../models/Bed');
const BloodUnit = require('../../models/BloodUnit');
const Donation = require('../../models/Donation');
const BloodRequest = require('../../models/BloodRequest');
const BedRequest = require('../../models/BedRequest');
const { USER_TYPES } = require('../../constants/roles');

async function dashboardSummary() {
  const [
    totalHospitals, totalUsers, totalDonors, totalReceivers,
    totalBeds, availableBeds, occupiedBeds,
    totalBloodUnits, availableBlood,
    pendingDonations, pendingBloodRequests, pendingBedRequests,
    emergencyBedRequests,
  ] = await Promise.all([
    Hospital.countDocuments(),
    User.countDocuments(),
    User.countDocuments({ userType: { $in: [USER_TYPES.DONOR, USER_TYPES.BOTH] } }),
    User.countDocuments({ userType: { $in: [USER_TYPES.RECEIVER, USER_TYPES.BOTH] } }),
    Bed.countDocuments(),
    Bed.countDocuments({ status: 'AVAILABLE' }),
    Bed.countDocuments({ status: 'OCCUPIED' }),
    BloodUnit.countDocuments(),
    BloodUnit.countDocuments({ status: 'AVAILABLE' }),
    Donation.countDocuments({ verificationStatus: { $in: ['PENDING', 'UNDER_REVIEW'] } }),
    BloodRequest.countDocuments({ status: 'PENDING' }),
    BedRequest.countDocuments({ status: 'PENDING' }),
    BedRequest.countDocuments({ isEmergency: true, status: { $in: ['PENDING', 'APPROVED'] } }),
  ]);

  return {
    totalHospitals, totalUsers, totalDonors, totalReceivers,
    totalBeds, availableBeds, occupiedBeds,
    totalBloodUnits, availableBlood,
    pendingDonations, pendingBloodRequests, pendingBedRequests, emergencyBedRequests,
  };
}

async function bloodInventoryByGroup() {
  return BloodUnit.aggregate([
    { $match: { status: 'AVAILABLE' } },
    { $group: { _id: '$bloodGroup', units: { $sum: 1 } } },
    { $project: { _id: 0, bloodGroup: '$_id', units: 1 } },
    { $sort: { bloodGroup: 1 } },
  ]);
}

async function bedOccupancyByType() {
  return Bed.aggregate([
    { $group: { _id: { bedType: '$bedType', status: '$status' }, count: { $sum: 1 } } },
    { $project: { _id: 0, bedType: '$_id.bedType', status: '$_id.status', count: 1 } },
  ]);
}

async function requestTrends(days = 30) {
  const since = new Date();
  since.setDate(since.getDate() - days);
  const [blood, bed] = await Promise.all([
    BloodRequest.aggregate([
      { $match: { createdAt: { $gte: since } } },
      { $group: { _id: { $dateToString: { format: '%Y-%m-%d', date: '$createdAt' } }, count: { $sum: 1 } } },
      { $sort: { _id: 1 } },
    ]),
    BedRequest.aggregate([
      { $match: { createdAt: { $gte: since } } },
      { $group: { _id: { $dateToString: { format: '%Y-%m-%d', date: '$createdAt' } }, count: { $sum: 1 } } },
      { $sort: { _id: 1 } },
    ]),
  ]);
  return { blood, bed };
}

module.exports = { dashboardSummary, bloodInventoryByGroup, bedOccupancyByType, requestTrends };
