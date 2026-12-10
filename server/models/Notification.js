const mongoose = require('mongoose');

const notificationSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    type: {
      type: String,
      enum: [
        'DONATION_APPROVED', 'DONATION_REJECTED', 'BLOOD_REQUEST_APPROVED', 'BLOOD_REQUEST_REJECTED',
        'BLOOD_REQUEST_FULFILLED', 'BED_REQUEST_APPROVED', 'BED_REQUEST_REJECTED', 'BED_ALLOCATED',
        'BLOOD_STOCK_ALERT', 'EMERGENCY_ALERT', 'GENERAL',
      ],
      required: true,
    },
    title: { type: String, required: true },
    message: { type: String, required: true },
    isRead: { type: Boolean, default: false, index: true },
    relatedEntity: {
      entityType: { type: String, enum: ['Donation', 'BloodRequest', 'BedRequest', 'BloodUnit', null], default: null },
      entityId: { type: mongoose.Schema.Types.ObjectId, default: null },
    },
  },
  { timestamps: true }
);

notificationSchema.index({ user: 1, isRead: 1, createdAt: -1 });

module.exports = mongoose.model('Notification', notificationSchema);
