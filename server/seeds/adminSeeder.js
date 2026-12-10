const User = require('../models/User');
const { ROLES } = require('../constants/roles');
const logger = require('../utils/logger');

async function seedAdmin() {
  const email = process.env.SEED_ADMIN_EMAIL || 'admin@mediSyncCare.test';
  const existing = await User.findOne({ email });
  if (existing) {
    logger.info(`[seed] Admin already exists (${email})`);
    const bloodStaff = await User.findOne({ role: ROLES.BLOOD_STAFF });
    const hospitalStaff = await User.findOne({ role: ROLES.HOSPITAL_STAFF });
    return { admin: existing, bloodStaff, hospitalStaff };
  }
  const admin = await User.create({
    name: 'System Administrator',
    email,
    password: process.env.SEED_ADMIN_PASSWORD || 'ChangeMe123!',
    phone: '0000000000',
    role: ROLES.ADMIN,
    isVerified: true,
  });
  logger.info(`[seed] Created admin ${email} (change the password immediately)`);

  const bloodStaff = await User.create({
    name: 'Blood Bank Staff',
    email: 'bloodstaff@mediSyncCare.test',
    password: 'ChangeMe123!',
    phone: '0000000001',
    role: ROLES.BLOOD_STAFF,
    isVerified: true,
  });

  const hospitalStaff = await User.create({
    name: 'Hospital Staff',
    email: 'hospitalstaff@mediSyncCare.test',
    password: 'ChangeMe123!',
    phone: '0000000002',
    role: ROLES.HOSPITAL_STAFF,
    isVerified: true,
  });

  logger.info('[seed] Created default BLOOD_STAFF and HOSPITAL_STAFF accounts');
  return { admin, bloodStaff, hospitalStaff };
}

module.exports = seedAdmin;
