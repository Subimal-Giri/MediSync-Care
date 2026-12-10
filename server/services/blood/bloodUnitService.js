const BloodUnit = require('../../models/BloodUnit');
const { adjustInventory } = require('./bloodInventoryService');
const { recordEvent } = require('../blockchain/blockchainService');
const { getIO } = require('../notification/notificationService');
const { EVENTS } = require('../../sockets/bloodSocket');

function emitToHospital(hospitalId, event, payload) {
  const io = getIO();
  if (io) io.to(`hospital:${hospitalId}`).emit(event, payload);
}

async function createFromApprovedDonation(donation, verifiedByUserId) {
  const collectionDate = donation.donationDate;
  const expiryDate = new Date(collectionDate);
  expiryDate.setDate(expiryDate.getDate() + 42); // standard whole-blood shelf life

  const unit = await BloodUnit.create({
    donation: donation._id,
    donor: donation.donor,
    hospital: donation.hospital,
    bloodGroup: donation.bloodGroup,
    collectionDate,
    expiryDate,
    verifiedBy: verifiedByUserId,
  });

  await adjustInventory(donation.hospital, donation.bloodGroup, { availableDelta: 1 });

  await recordEvent('BLOOD_UNIT_ADDED', {
    unitId: unit.unitId,
    hospital: String(donation.hospital),
    bloodGroup: donation.bloodGroup,
    collectionDate,
  });

  emitToHospital(donation.hospital, EVENTS.ADDED, {
    unitId: unit.unitId, bloodGroup: donation.bloodGroup, hospital: donation.hospital,
  });

  return unit;
}

async function reserveUnitsForRequest(hospitalId, bloodGroup, unitsNeeded) {
  const units = await BloodUnit.find({ hospital: hospitalId, bloodGroup, status: 'AVAILABLE' })
    .sort({ expiryDate: 1 }) // FEFO: first-expiring-first-out
    .limit(unitsNeeded);

  if (units.length < unitsNeeded) return null; // not enough stock

  const ids = units.map((u) => u._id);
  await BloodUnit.updateMany({ _id: { $in: ids } }, { status: 'RESERVED' });
  await adjustInventory(hospitalId, bloodGroup, { availableDelta: -units.length, reservedDelta: units.length });
  emitToHospital(hospitalId, EVENTS.RESERVED, { hospital: hospitalId, bloodGroup, count: units.length });

  return units;
}

async function issueReservedUnits(unitIds, hospitalId, bloodGroup) {
  await BloodUnit.updateMany({ _id: { $in: unitIds } }, { status: 'ISSUED' });
  await adjustInventory(hospitalId, bloodGroup, { reservedDelta: -unitIds.length });
  await recordEvent('BLOOD_UNIT_ISSUED', { hospital: String(hospitalId), bloodGroup, count: unitIds.length });
  emitToHospital(hospitalId, EVENTS.ISSUED, { hospital: hospitalId, bloodGroup, count: unitIds.length });
}

async function expireOverdueUnits() {
  const now = new Date();
  const expired = await BloodUnit.find({ status: 'AVAILABLE', expiryDate: { $lt: now } });
  for (const unit of expired) {
    // eslint-disable-next-line no-await-in-loop
    await BloodUnit.updateOne({ _id: unit._id }, { status: 'EXPIRED' });
    // eslint-disable-next-line no-await-in-loop
    await adjustInventory(unit.hospital, unit.bloodGroup, { availableDelta: -1 });
    emitToHospital(unit.hospital, EVENTS.EXPIRED, { unitId: unit.unitId, bloodGroup: unit.bloodGroup });
  }
  return expired.length;
}

module.exports = { createFromApprovedDonation, reserveUnitsForRequest, issueReservedUnits, expireOverdueUnits };
