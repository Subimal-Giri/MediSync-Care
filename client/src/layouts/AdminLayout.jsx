import { LayoutDashboard, Users, Building2, BedDouble, Droplet, ListChecks, ShieldCheck, BarChart3 } from 'lucide-react';
import DashboardLayout from './DashboardLayout.jsx';

const items = [
  { to: '/admin/dashboard', label: 'Overview', icon: LayoutDashboard, end: true },
  { to: '/admin/users', label: 'Users', icon: Users },
  { to: '/admin/hospitals', label: 'Hospitals', icon: Building2 },
  { to: '/admin/beds', label: 'Beds', icon: BedDouble },
  { to: '/admin/blood', label: 'Blood Inventory', icon: Droplet },
  { to: '/admin/requests', label: 'Requests', icon: ListChecks },
  { to: '/admin/blockchain', label: 'Audit Trail', icon: ShieldCheck },
  { to: '/admin/reports', label: 'Reports', icon: BarChart3 },
];

export default function AdminLayout() {
  return <DashboardLayout sidebarItems={items} sidebarTitle="Admin Console" />;
}
