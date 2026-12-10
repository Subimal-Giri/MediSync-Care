const BloodRequest = require('../../models/BloodRequest');
const { reserveUnitsForRequest, issueReservedUnits } = require('../blood/bloodUnitService');
const { notifyUser } = require('../notification/notificationService');
const { recordEvent } = require('../blockchain/blockchainService');
const ApiError = require('../../utils/ApiError');

async function createRequest(receiverId, payload) {
  const request = await BloodRequest.create({ receiver: receiverId, ...payload });
  await recordEvent('BLOOD_REQUEST_CREATED', {
    requestId: String(request._id),
    hospital: String(payload.hospital),
    bloodGroup: payload.bloodGroup,
    unitsRequired: payload.unitsRequired,
    urgency: payload.urgency,
  });
  return request;
}

async function approveRequest(requestId, staffId) {
  const request = await BloodRequest.findById(requestId);
  if (!request) throw ApiError.notFound('Blood request not found');
  if (request.status !== 'PENDING') throw ApiError.badRequest('Request already reviewed');

  const units = await reserveUnitsForRequest(request.hospital, request.bloodGroup, request.unitsRequired);
  if (!units) {
    throw ApiError.badRequest('Insufficient blood stock to approve this request right now');
  }

  request.status = 'RESERVED';
  request.unitsAllocated = units.length;
  request.allocatedUnits = units.map((u) => u._id);
  request.reviewedBy = staffId;
  await request.save();

  await notifyUser(request.receiver, {
    type: 'BLOOD_REQUEST_APPROVED',
    title: 'Blood request approved',
    message: `Your ${request.bloodGroup} blood request has been approved and reserved.`,
    relatedEntity: { entityType: 'BloodRequest', entityId: request._id },
  });

  await recordEvent('BLOOD_REQUEST_APPROVED', { requestId: String(request._id), unitsAllocated: units.length });
  return request;
}

async function rejectRequest(requestId, staffId, reason) {
  const request = await BloodRequest.findById(requestId);
  if (!request) throw ApiError.notFound('Blood request not found');
  request.status = 'REJECTED';
  request.reviewedBy = staffId;
  await request.save();

  await notifyUser(request.receiver, {
    type: 'BLOOD_REQUEST_REJECTED',
    title: 'Blood request declined',
    message: reason || 'Your blood request could not be approved. Please contact the blood bank for details.',
    relatedEntity: { entityType: 'BloodRequest', entityId: request._id },
  });

  return request;
}

async function fulfillRequest(requestId, staffId) {
  const request = await BloodRequest.findById(requestId);
  if (!request) throw ApiError.notFound('Blood request not found');
  if (request.status !== 'RESERVED') throw ApiError.badRequest('Request must be reserved before it can be fulfilled');

  await issueReservedUnits(request.allocatedUnits, request.hospital, request.bloodGroup);

  request.status = 'FULFILLED';
  request.fulfilledBy = staffId;
  await request.save();

  await notifyUser(request.receiver, {
    type: 'BLOOD_REQUEST_FULFILLED',
    title: 'Blood request fulfilled',
    message: `${request.unitsAllocated} unit(s) of ${request.bloodGroup} have been issued for your request.`,
    relatedEntity: { entityType: 'BloodRequest', entityId: request._id },
  });

  await recordEvent('BLOOD_REQUEST_APPROVED', { requestId: String(request._id), status: 'FULFILLED' });
  return request;
}

module.exports = { createRequest, approveRequest, rejectRequest, fulfillRequest };
