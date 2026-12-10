import { Routes, Route, Navigate } from 'react-router-dom';

import PublicLayout from '../layouts/PublicLayout.jsx';
import AuthLayout from '../layouts/AuthLayout.jsx';
import UserLayout from '../layouts/UserLayout.jsx';
import BloodStaffLayout from '../layouts/BloodStaffLayout.jsx';
import HospitalStaffLayout from '../layouts/HospitalStaffLayout.jsx';
import AdminLayout from '../layouts/AdminLayout.jsx';

import ProtectedRoute from './ProtectedRoute.jsx';
import RoleRoute from './RoleRoute.jsx';

// Public pages
import Home from '../pages/public/Home.jsx';
import About from '../pages/public/About.jsx';
import Contact from '../pages/public/Contact.jsx';
import DonateBlood from '../pages/public/DonateBlood.jsx';
import ReceiveBlood from '../pages/public/ReceiveBlood.jsx';
import Emergency from '../pages/public/Emergency.jsx';
import NotFound from '../pages/public/NotFound.jsx';

// Auth pages
import Login from '../pages/auth/Login.jsx';
import Register from '../pages/auth/Register.jsx';
import ForgotPassword from '../pages/auth/ForgotPassword.jsx';
import ResetPassword from '../pages/auth/ResetPassword.jsx';

// Shared
import Profile from '../pages/Profile.jsx';
import Notifications from '../pages/Notifications.jsx';

// Donor / Receiver (unified USER role)
import DonorDashboard from '../pages/donor/DonorDashboard.jsx';
import DonateFormPage from '../pages/donor/DonateFormPage.jsx';
import DonationHistory from '../pages/donor/DonationHistory.jsx';
import ReceiverDashboard from '../pages/receiver/ReceiverDashboard.jsx';
import FindBlood from '../pages/receiver/FindBlood.jsx';
import RequestBed from '../pages/receiver/RequestBed.jsx';

// Blood Staff
import BloodStaffDashboard from '../pages/bloodStaff/BloodStaffDashboard.jsx';
import DonationReview from '../pages/bloodStaff/Donations/DonationReview.jsx';
import InventoryDashboard from '../pages/bloodStaff/Inventory/InventoryDashboard.jsx';
import RequestApproval from '../pages/bloodStaff/Requests/RequestApproval.jsx';

// Hospital Staff
import HospitalStaffDashboard from '../pages/hospitalStaff/HospitalStaffDashboard.jsx';
import HospitalStaffBedRequests from '../pages/hospitalStaff/HospitalStaffBedRequests.jsx';
import BedManagement from '../pages/admin/Beds/BedManagement.jsx';

// Admin
import AdminDashboard from '../pages/admin/AdminDashboard.jsx';
import UserManagement from '../pages/admin/Users/UserManagement.jsx';
import HospitalManagement from '../pages/admin/Hospitals/HospitalManagement.jsx';
import AdminBloodInventory from '../pages/admin/Blood/AdminBloodInventory.jsx';
import RequestManagement from '../pages/admin/Requests/RequestManagement.jsx';
import AuditTrail from '../pages/admin/Blockchain/AuditTrail.jsx';
import ReportsDashboard from '../pages/admin/Reports/ReportsDashboard.jsx';

import { useAuth } from '../hooks/useAuth';

// /dashboard resolves to the right home screen for the logged-in user's role.
function DashboardRedirect() {
  const { user } = useAuth();
  const isDonor = user?.userType === 'DONOR' || user?.userType === 'BOTH';
  const isReceiver = user?.userType === 'RECEIVER' || user?.userType === 'BOTH';
  if (isDonor && !isReceiver) return <DonorDashboard />;
  if (isReceiver && !isDonor) return <ReceiverDashboard />;
  if (isDonor && isReceiver) return <CombinedDashboard />;
  return <DonorDashboard />;
}

function CombinedDashboard() {
  return (
    <div className="space-y-10">
      <ReceiverDashboard />
      <hr className="border-slate-100" />
      <DonorDashboard />
    </div>
  );
}

export default function AppRoutes() {
  return (
    <Routes>
      {/* Public site */}
      <Route element={<PublicLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/donate-blood" element={<DonateBlood />} />
        <Route path="/receive-blood" element={<ReceiveBlood />} />
        <Route path="/emergency" element={<Emergency />} />
      </Route>

      {/* Auth */}
      <Route element={<AuthLayout />}>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password" element={<ResetPassword />} />
      </Route>

      {/* Authenticated USER (donor/receiver) */}
      <Route element={<ProtectedRoute><UserLayout /></ProtectedRoute>}>
        <Route path="/dashboard" element={<DashboardRedirect />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/notifications" element={<Notifications />} />
        <Route path="/donor/donate" element={<DonateFormPage />} />
        <Route path="/donor/history" element={<DonationHistory />} />
        <Route path="/receiver/find-blood" element={<FindBlood />} />
        <Route path="/receiver/request-bed" element={<RequestBed />} />
      </Route>

      {/* Blood Staff */}
      <Route element={<RoleRoute roles={['BLOOD_STAFF', 'ADMIN']}><BloodStaffLayout /></RoleRoute>}>
        <Route path="/blood-staff/dashboard" element={<BloodStaffDashboard />} />
        <Route path="/blood-staff/donations" element={<DonationReview />} />
        <Route path="/blood-staff/inventory" element={<InventoryDashboard />} />
        <Route path="/blood-staff/requests" element={<RequestApproval />} />
      </Route>

      {/* Hospital Staff */}
      <Route element={<RoleRoute roles={['HOSPITAL_STAFF', 'ADMIN']}><HospitalStaffLayout /></RoleRoute>}>
        <Route path="/hospital-staff/dashboard" element={<HospitalStaffDashboard />} />
        <Route path="/hospital-staff/beds" element={<BedManagement />} />
        <Route path="/hospital-staff/bed-requests" element={<HospitalStaffBedRequests />} />
      </Route>

      {/* Admin */}
      <Route element={<RoleRoute roles={['ADMIN']}><AdminLayout /></RoleRoute>}>
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/admin/users" element={<UserManagement />} />
        <Route path="/admin/hospitals" element={<HospitalManagement />} />
        <Route path="/admin/beds" element={<BedManagement />} />
        <Route path="/admin/blood" element={<AdminBloodInventory />} />
        <Route path="/admin/requests" element={<RequestManagement />} />
        <Route path="/admin/blockchain" element={<AuditTrail />} />
        <Route path="/admin/reports" element={<ReportsDashboard />} />
      </Route>

      <Route path="/404" element={<NotFound />} />
      <Route path="*" element={<Navigate to="/404" replace />} />
    </Routes>
  );
}
