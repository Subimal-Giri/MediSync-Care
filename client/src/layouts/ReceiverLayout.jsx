import { LayoutDashboard, HeartPulse, BedDouble, UserCircle } from 'lucide-react';
import DashboardLayout from './DashboardLayout.jsx';

const items = [
  { to: '/dashboard', label: 'Overview', icon: LayoutDashboard, end: true },
  { to: '/receiver/find-blood', label: 'Find & Request Blood', icon: HeartPulse },
  { to: '/receiver/request-bed', label: 'Request a Bed', icon: BedDouble },
  { to: '/receiver/profile', label: 'Profile', icon: UserCircle },
];

export default function ReceiverLayout() {
  return <DashboardLayout sidebarItems={items} sidebarTitle="Receiver Panel" />;
}
