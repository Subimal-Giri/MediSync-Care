import { Outlet, Link } from 'react-router-dom';
import { Droplet, ShieldCheck, Clock, MapPin } from 'lucide-react';

export default function AuthLayout() {
  return (
    <div className="grid min-h-screen grid-cols-1 lg:grid-cols-2">
      <div className="relative hidden flex-col justify-between overflow-hidden bg-brand-600 p-12 text-white lg:flex">
        <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-brand-500/40 blur-3xl" />
        <div className="absolute -bottom-32 -left-16 h-72 w-72 rounded-full bg-brand-700/50 blur-3xl" />

        <Link to="/" className="relative z-10 flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/15">
            <Droplet className="h-5 w-5" fill="currentColor" />
          </span>
          <span className="font-display text-xl font-extrabold">MediSync Care</span>
        </Link>

        <div className="relative z-10">
          <h2 className="font-display text-3xl font-bold leading-snug">
            Connecting donors, patients, and hospitals — in real time.
          </h2>
          <p className="mt-3 max-w-md text-brand-100">
            One platform to find beds, request blood, and coordinate emergency care across your city's hospital network.
          </p>
          <div className="mt-8 space-y-4">
            <Feature icon={ShieldCheck} text="Verified hospitals & blood banks" />
            <Feature icon={Clock} text="Real-time bed & blood availability" />
            <Feature icon={MapPin} text="Intelligent nearest-hospital matching" />
          </div>
        </div>

        <p className="relative z-10 text-sm text-brand-100">© {new Date().getFullYear()} MediSync Care</p>
      </div>

      <div className="flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-md">
          <Outlet />
        </div>
      </div>
    </div>
  );
}

function Feature({ icon: Icon, text }) {
  return (
    <div className="flex items-center gap-3">
      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/15"><Icon className="h-4 w-4" /></span>
      <span className="text-sm text-brand-50">{text}</span>
    </div>
  );
}
