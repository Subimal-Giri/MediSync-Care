// Administrative roles - who the person IS in the system.
const ROLES = Object.freeze({
  ADMIN: 'ADMIN',
  BLOOD_STAFF: 'BLOOD_STAFF',
  HOSPITAL_STAFF: 'HOSPITAL_STAFF',
  USER: 'USER', // ordinary account holder (may also be DONOR / RECEIVER / BOTH via userType)
});

// userType - what the person USES the platform for. Kept separate from role
// so one account can donate blood AND request blood without two logins.
const USER_TYPES = Object.freeze({
  DONOR: 'DONOR',
  RECEIVER: 'RECEIVER',
  BOTH: 'BOTH',
});

module.exports = { ROLES, USER_TYPES };
