const BedRequest = require('../../models/BedRequest');
const Bed = require('../../models/Bed');
const { notifyUser } = require('../notification/notificationService');
const { recordEvent } = require('../blockchain/blockchainService');
const ApiError = require('../../utils/ApiError');

async function createRequest(patientId, payload) {
  const request = await BedRequest.create({ patient: patientId, ...payload });
  await recordEvent('BED_REQUEST_APPROVED', { requestId: String(request._id), status: 'CREATED' }); // event trail also covers creation
  return request;
}

async function approveAndAllocate(requestId, staffId) {
  const request = await BedRequest.findById(requestId);
  if (!request) throw ApiError.notFound('Bed request not found');
  if (request.status !== 'PENDING') throw ApiError.badRequest('Request already reviewed');

  const bed = await Bed.findOneAndUpdate(
    { hospital: request.hospital, bedType: request.bedType, status: 'AVAILABLE' },
    { status: 'RESERVED', lastStatusChange: new Date() },
    { new: true }
  );
  if (!bed) throw ApiError.badRequest('No available bed of the requested type at this hospital');

  request.status = 'APPROVED';
  request.allocatedBed = bed._id;
  request.reviewedBy = staffId;
  await request.save();

  await notifyUser(request.patient, {
    type: 'BED_REQUEST_APPROVED',
    title: 'Bed request approved',
    message: `A ${request.bedType} bed has been reserved for you.`,
    relatedEntity: { entityType: 'BedRequest', entityId: request._id },
  });

  await recordEvent('BED_REQUEST_APPROVED', { requestId: String(request._id), bedId: String(bed._id) });
  return request;
}

async function markAllocated(requestId) {
  const request = await BedRequest.findById(requestId);
  if (!request || !request.allocatedBed) throw ApiError.badRequest('Request has no reserved bed');

  await Bed.findByIdAndUpdate(request.allocatedBed, {
    status: 'OCCUPIED',
    currentPatient: request.patient,
    lastStatusChange: new Date(),
  });
  request.status = 'ALLOCATED';
  await request.save();

  await notifyUser(request.patient, {
    type: 'BED_ALLOCATED',
    title: 'Bed allocated',
    message: 'You have been checked in to your allocated bed.',
    relatedEntity: { entityType: 'BedRequest', entityId: request._id },
  });

  await recordEvent('BED_ALLOCATED', { requestId: String(request._id) });
  return request;
}

async function rejectRequest(requestId, staffId, reason) {
  const request = await BedRequest.findById(requestId);
  if (!request) throw ApiError.notFound('Bed request not found');
  request.status = 'REJECTED';
  request.reviewedBy = staffId;
  request.reviewNotes = reason;
  await request.save();

  await notifyUser(request.patient, {
    type: 'BED_REQUEST_REJECTED',
    title: 'Bed request declined',
    message: reason || 'Your bed request could not be approved at this hospital right now.',
    relatedEntity: { entityType: 'BedRequest', entityId: request._id },
  });
  return request;
}

module.exports = { createRequest, approveAndAllocate, markAllocated, rejectRequest };
