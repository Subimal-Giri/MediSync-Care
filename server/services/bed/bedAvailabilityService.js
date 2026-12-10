const Bed = require('../../models/Bed');

async function getAvailability(filters = {}) {
  const match = { status: 'AVAILABLE', ...filters };
  return Bed.aggregate([
    { $match: match },
    { $group: { _id: { hospital: '$hospital', bedType: '$bedType' }, count: { $sum: 1 } } },
    { $project: { _id: 0, hospital: '$_id.hospital', bedType: '$_id.bedType', count: 1 } },
  ]);
}

module.exports = { getAvailability };
