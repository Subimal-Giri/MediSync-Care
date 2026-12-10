const BloodInventory = require('../../models/BloodInventory');

async function adjustInventory(hospitalId, bloodGroup, { availableDelta = 0, reservedDelta = 0 }) {
  return BloodInventory.findOneAndUpdate(
    { hospital: hospitalId, bloodGroup },
    { $inc: { unitsAvailable: availableDelta, unitsReserved: reservedDelta } },
    { upsert: true, new: true, setDefaultsOnInsert: true }
  );
}

async function getAvailability({ hospital, bloodGroup } = {}) {
  const filter = {};
  if (hospital) filter.hospital = hospital;
  if (bloodGroup) filter.bloodGroup = bloodGroup;
  return BloodInventory.find(filter).populate('hospital', 'name city address');
}

async function getLowStock() {
  return BloodInventory.find({ $expr: { $lt: ['$unitsAvailable', '$minimumThreshold'] } }).populate(
    'hospital',
    'name city'
  );
}

module.exports = { adjustInventory, getAvailability, getLowStock };
