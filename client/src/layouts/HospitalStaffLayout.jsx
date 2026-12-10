import { LayoutDashboard, BedDouble, ListChecks } from 'lucide-react';
import DashboardLayout from './DashboardLayout.jsx';

const items = [
  { to: '/hospital-staff/dashboard', label: 'Overview', icon: LayoutDashboard, end: true },
  { to: '/hospital-staff/beds', label: 'Manage Beds', icon: BedDouble },
  { to: '/hospital-staff/bed-requests', label: 'Bed Requests', icon: ListChecks },
];

export default function HospitalStaffLayout() {
  return <DashboardLayout sidebarItems={items} sidebarTitle="Hospital Staff" />;
}
