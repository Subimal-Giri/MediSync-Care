import { Outlet } from 'react-router-dom';
import Navbar from '../components/layout/Navbar.jsx';
import Sidebar from '../components/layout/Sidebar.jsx';
import MobileNav from '../components/layout/MobileNav.jsx';

export default function DashboardLayout({ sidebarItems, sidebarTitle }) {
  return (
    <div className="flex min-h-screen flex-col bg-canvas">
      <Navbar />
      <div className="mx-auto flex w-full max-w-[1600px] flex-1">
        <Sidebar items={sidebarItems} title={sidebarTitle} />
        <main className="flex-1 px-4 py-8 pb-20 sm:px-6 lg:px-8 lg:pb-8">
          <Outlet />
        </main>
      </div>
      <MobileNav items={sidebarItems} />
    </div>
  );
}
