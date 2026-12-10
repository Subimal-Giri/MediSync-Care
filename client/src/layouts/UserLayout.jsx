import { LayoutDashboard, Droplet, History, UserCircle, HeartPulse, BedDouble } from 'lucide-react';
import DashboardLayout from './DashboardLayout.jsx';
import { useAuth } from '../hooks/useAuth';

export default function UserLayout() {
  const { user } = useAuth();
  const isDonor = user?.userType === 'DONOR' || user?.userType === 'BOTH';
  const isReceiver = user?.userType === 'RECEIVER' || user?.userType === 'BOTH';

  const items = [
    { to: '/dashboard', label: 'Overview', icon: LayoutDashboard, end: true },
    ...(isDonor ? [
      { to: '/donor/donate', label: 'Donate Blood', icon: Droplet },
      { to: '/donor/history', label: 'My Donations', icon: History },
    ] : []),
    ...(isReceiver ? [
      { to: '/receiver/find-blood', label: 'Find & Request Blood', icon: HeartPulse },
      { to: '/receiver/request-bed', label: 'Request a Bed', icon: BedDouble },
    ] : []),
    { to: '/profile', label: 'Profile', icon: UserCircle },
  ];

  return <DashboardLayout sidebarItems={items} sidebarTitle="My Account" />;
}
