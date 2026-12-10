export function canManageBloodInventory(user) {
  return user && ['ADMIN', 'BLOOD_STAFF'].includes(user.role);
}
export function canManageBeds(user) {
  return user && ['ADMIN', 'HOSPITAL_STAFF'].includes(user.role);
}
