import { Link } from 'react-router-dom';
import { Droplet, Phone, Mail, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 py-14 sm:px-6 md:grid-cols-4 lg:px-8">
        <div>
          <div className="mb-3 flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-500 text-white">
              <Droplet className="h-4 w-4" fill="currentColor" />
            </span>
            <span className="font-display text-lg font-extrabold text-brand-600">MediSync Care</span>
          </div>
          <p className="text-sm leading-relaxed text-slate-500">
            Real-time hospital bed and blood resource management — connecting donors, patients, and hospitals when it matters most.
          </p>
        </div>

        <div>
          <h4 className="mb-3 text-sm font-semibold text-ink">Platform</h4>
          <ul className="space-y-2 text-sm text-slate-500">
            <li><Link to="/donate-blood" className="hover:text-brand-600">Donate Blood</Link></li>
            <li><Link to="/receive-blood" className="hover:text-brand-600">Request Blood</Link></li>
            <li><Link to="/emergency" className="hover:text-brand-600">Emergency Assistance</Link></li>
            <li><Link to="/register" className="hover:text-brand-600">Create an Account</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="mb-3 text-sm font-semibold text-ink">Company</h4>
          <ul className="space-y-2 text-sm text-slate-500">
            <li><Link to="/about" className="hover:text-brand-600">About Us</Link></li>
            <li><Link to="/contact" className="hover:text-brand-600">Contact Us</Link></li>
            <li><a href="#" className="hover:text-brand-600">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-brand-600">Terms of Service</a></li>
          </ul>
        </div>

        <div>
          <h4 className="mb-3 text-sm font-semibold text-ink">Emergency Contact</h4>
          <ul className="space-y-2 text-sm text-slate-500">
            <li className="flex items-center gap-2"><Phone className="h-4 w-4 text-brand-500" /> +91 1800-000-000</li>
            <li className="flex items-center gap-2"><Mail className="h-4 w-4 text-brand-500" /> help@mediSyncCare.example</li>
            <li className="flex items-center gap-2"><MapPin className="h-4 w-4 text-brand-500" /> Mumbai, India</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-slate-100 py-5 text-center text-xs text-slate-400">
        © {new Date().getFullYear()} MediSync Care. All rights reserved. This platform assists coordination only and does not replace emergency medical services — always call your local emergency number in a life-threatening situation.
      </div>
    </footer>
  );
}
