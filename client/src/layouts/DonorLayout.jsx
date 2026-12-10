import { LayoutDashboard, Droplet, History, UserCircle } from 'lucide-react';
import DashboardLayout from './DashboardLayout.jsx';

const items = [
  { to: '/dashboard', label: 'Overview', icon: LayoutDashboard, end: true },
  { to: '/donor/donate', label: 'Donate Blood', icon: Droplet },
  { to: '/donor/history', label: 'My Donations', icon: History },
  { to: '/donor/profile', label: 'Profile', icon: UserCircle },
];

export default function DonorLayout() {
  return <DashboardLayout sidebarItems={items} sidebarTitle="Donor Panel" />;
}
