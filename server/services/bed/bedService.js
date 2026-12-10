const Bed = require('../../models/Bed');

async function createBed(payload) {
  return Bed.create(payload);
}

async function listByHospital(hospitalId, filters = {}) {
  return Bed.find({ hospital: hospitalId, ...filters }).sort({ bedType: 1, bedNumber: 1 });
}

async function updateStatus(bedId, status) {
  return Bed.findByIdAndUpdate(bedId, { status, lastStatusChange: new Date() }, { new: true });
}

module.exports = { createBed, listByHospital, updateStatus };
