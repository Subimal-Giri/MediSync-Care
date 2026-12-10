import { useAuth } from './useAuth';

export function usePermissions() {
  const { user } = useAuth();
  const role = user?.role;
  return {
    isAdmin: role === 'ADMIN',
    isBloodStaff: role === 'BLOOD_STAFF',
    isHospitalStaff: role === 'HOSPITAL_STAFF',
    isDonor: user?.userType === 'DONOR' || user?.userType === 'BOTH',
    isReceiver: user?.userType === 'RECEIVER' || user?.userType === 'BOTH',
  };
}
