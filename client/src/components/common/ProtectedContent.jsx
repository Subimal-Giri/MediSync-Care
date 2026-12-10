import { usePermissions } from '../../hooks/usePermissions';

// Wrap admin/staff-only bits of a shared page: <ProtectedContent roles={['ADMIN']}>...</ProtectedContent>
export default function ProtectedContent({ roles = [], children }) {
  const { isAdmin, isBloodStaff, isHospitalStaff } = usePermissions();
  const roleMap = { ADMIN: isAdmin, BLOOD_STAFF: isBloodStaff, HOSPITAL_STAFF: isHospitalStaff };
  const allowed = roles.some((r) => roleMap[r]);
  if (!allowed) return null;
  return children;
}
