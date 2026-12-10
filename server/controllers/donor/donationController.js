const asyncHandler = require('../../utils/asyncHandler');
const ApiResponse = require('../../utils/ApiResponse');
const ApiError = require('../../utils/ApiError');
const Donation = require('../../models/Donation');
const donationService = require('../../services/donor/donationService');
const { getPagination, buildPaginatedResponse } = require('../../utils/pagination');

const createDonation = asyncHandler(async (req, res) => {
  const donation = await donationService.submitDonation(req.user._id, req.body);
  res.status(201).json(new ApiResponse(201, { donation }, 'Donation request submitted for review'));
});

const listMyDonations = asyncHandler(async (req, res) => {
  const { page, limit, skip } = getPagination(req.query);
  const [data, total] = await Promise.all([
    Donation.find({ donor: req.user._id }).sort({ createdAt: -1 }).skip(skip).limit(limit).populate('hospital', 'name city'),
    Donation.countDocuments({ donor: req.user._id }),
  ]);
  res.json(new ApiResponse(200, buildPaginatedResponse({ page, limit, total, data })));
});

const getDonationById = asyncHandler(async (req, res) => {
  const donation = await Donation.findById(req.params.id).populate('hospital', 'name city');
  if (!donation) throw ApiError.notFound('Donation not found');
  const isOwner = String(donation.donor) === String(req.user._id);
  const isStaff = ['ADMIN', 'BLOOD_STAFF'].includes(req.user.role);
  if (!isOwner && !isStaff) throw ApiError.forbidden();
  res.json(new ApiResponse(200, { donation }));
});

const cancelDonation = asyncHandler(async (req, res) => {
  const donation = await Donation.findOne({ _id: req.params.id, donor: req.user._id });
  if (!donation) throw ApiError.notFound('Donation not found');
  if (!['PENDING', 'UNDER_REVIEW'].includes(donation.verificationStatus)) {
    throw ApiError.badRequest('Only pending donations can be cancelled');
  }
  donation.verificationStatus = 'CANCELLED';
  await donation.save();
  res.json(new ApiResponse(200, { donation }, 'Donation cancelled'));
});

// --- Blood Staff endpoints ---
const listPendingDonations = asyncHandler(async (req, res) => {
  const { page, limit, skip } = getPagination(req.query);
  const filter = { verificationStatus: { $in: ['PENDING', 'UNDER_REVIEW'] } };
  const [data, total] = await Promise.all([
    Donation.find(filter).sort({ createdAt: 1 }).skip(skip).limit(limit).populate('donor', 'name phone').populate('hospital', 'name'),
    Donation.countDocuments(filter),
  ]);
  res.json(new ApiResponse(200, buildPaginatedResponse({ page, limit, total, data })));
});

const verifyDonation = asyncHandler(async (req, res) => {
  const donation = await Donation.findByIdAndUpdate(
    req.params.id,
    { verificationStatus: 'UNDER_REVIEW' },
    { new: true }
  );
  if (!donation) throw ApiError.notFound('Donation not found');
  res.json(new ApiResponse(200, { donation }, 'Marked as under review'));
});

const approveDonation = asyncHandler(async (req, res) => {
  const donation = await donationService.reviewDonation(req.params.id, req.user._id, {
    eligibilityStatus: 'ELIGIBLE',
    staffNotes: req.body.staffNotes,
  });
  res.json(new ApiResponse(200, { donation }, 'Donation approved and blood unit created'));
});

const rejectDonation = asyncHandler(async (req, res) => {
  const donation = await donationService.reviewDonation(req.params.id, req.user._id, {
    eligibilityStatus: 'INELIGIBLE',
    staffNotes: req.body.staffNotes,
  });
  res.json(new ApiResponse(200, { donation }, 'Donation rejected'));
});

module.exports = {
  createDonation, listMyDonations, getDonationById, cancelDonation,
  listPendingDonations, verifyDonation, approveDonation, rejectDonation,
};
