const Donation = require('../../models/Donation');
const DonorProfile = require('../../models/DonorProfile');
const { recordEvent } = require('../blockchain/blockchainService');
const { createFromApprovedDonation } = require('../blood/bloodUnitService');
const { notifyUser } = require('../notification/notificationService');
const ApiError = require('../../utils/ApiError');

async function submitDonation(donorId, payload) {
  const profile = await DonorProfile.findOne({ user: donorId });
  if (profile && profile.lastDonationDate) {
    const nextEligible = profile.nextEligibleDate();
    if (nextEligible > new Date()) {
      throw ApiError.badRequest(
        `Not yet eligible to donate again. Next eligible date: ${nextEligible.toDateString()}`
      );
    }
  }

  const donation = await Donation.create({ donor: donorId, ...payload });

  await recordEvent('DONATION_CREATED', {
    donationId: String(donation._id),
    hospital: String(payload.hospital),
    bloodGroup: payload.bloodGroup,
  });

  return donation;
}

async function reviewDonation(donationId, staffId, { eligibilityStatus, staffNotes }) {
  const donation = await Donation.findById(donationId);
  if (!donation) throw ApiError.notFound('Donation not found');
  if (donation.verificationStatus !== 'PENDING' && donation.verificationStatus !== 'UNDER_REVIEW') {
    throw ApiError.badRequest('Donation has already been reviewed');
  }

  donation.eligibilityStatus = eligibilityStatus;
  donation.staffNotes = staffNotes;
  donation.reviewedBy = staffId;

  if (eligibilityStatus === 'INELIGIBLE') {
    donation.verificationStatus = 'REJECTED';
    await donation.save();
    await notifyUser(donation.donor, {
      type: 'DONATION_REJECTED',
      title: 'Donation not approved',
      message: 'Your blood donation submission was reviewed and could not be approved at this time.',
      relatedEntity: { entityType: 'Donation', entityId: donation._id },
    });
    await recordEvent('DONATION_REJECTED', { donationId: String(donation._id) });
    return donation;
  }

  donation.verificationStatus = 'APPROVED';
  await donation.save();

  const unit = await createFromApprovedDonation(donation, staffId);
  donation.bloodUnit = unit._id;
  donation.verificationStatus = 'COMPLETED';
  await donation.save();

  await DonorProfile.findOneAndUpdate(
    { user: donation.donor },
    { $inc: { totalDonations: 1 }, $set: { lastDonationDate: donation.donationDate } },
    { upsert: false }
  );

  await notifyUser(donation.donor, {
    type: 'DONATION_APPROVED',
    title: 'Donation approved',
    message: 'Your blood donation has been verified successfully. Thank you for saving lives!',
    relatedEntity: { entityType: 'Donation', entityId: donation._id },
  });

  await recordEvent('DONATION_APPROVED', {
    donationId: String(donation._id),
    unitId: unit.unitId,
    bloodGroup: donation.bloodGroup,
  });

  return donation;
}

module.exports = { submitDonation, reviewDonation };
