import { LayoutDashboard, ClipboardCheck, Warehouse, ListChecks } from 'lucide-react';
import DashboardLayout from './DashboardLayout.jsx';

const items = [
  { to: '/blood-staff/dashboard', label: 'Overview', icon: LayoutDashboard, end: true },
  { to: '/blood-staff/donations', label: 'Donation Requests', icon: ClipboardCheck },
  { to: '/blood-staff/inventory', label: 'Blood Inventory', icon: Warehouse },
  { to: '/blood-staff/requests', label: 'Blood Requests', icon: ListChecks },
];

export default function BloodStaffLayout() {
  return <DashboardLayout sidebarItems={items} sidebarTitle="Blood Bank Staff" />;
}
