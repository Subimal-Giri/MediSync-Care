const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const { ROLES, USER_TYPES } = require('../constants/roles');

const pointSchema = new mongoose.Schema(
  {
    type: { type: String, enum: ['Point'], default: 'Point' },
    coordinates: { type: [Number], default: undefined }, // [lng, lat]
  },
  { _id: false }
);

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 100 },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true, index: true },
    password: { type: String, required: true, minlength: 8, select: false },
    phone: { type: String, trim: true, index: true },

    role: { type: String, enum: Object.values(ROLES), default: ROLES.USER },
    userType: { type: String, enum: [...Object.values(USER_TYPES), null], default: null },

    profileImage: { type: String, default: null },
    address: { type: String, trim: true },
    location: { type: pointSchema, index: '2dsphere' },

    isVerified: { type: Boolean, default: false },
    isActive: { type: Boolean, default: true },
    lastLogin: { type: Date, default: null },
  },
  { timestamps: true }
);

userSchema.pre('save', async function hashPassword(next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 12);
  next();
});

userSchema.methods.comparePassword = function comparePassword(candidate) {
  return bcrypt.compare(candidate, this.password);
};

userSchema.methods.isDonorEligibleType = function isDonorEligibleType() {
  return this.userType === USER_TYPES.DONOR || this.userType === USER_TYPES.BOTH;
};

userSchema.methods.isReceiverEligibleType = function isReceiverEligibleType() {
  return this.userType === USER_TYPES.RECEIVER || this.userType === USER_TYPES.BOTH;
};

module.exports = mongoose.model('User', userSchema);
