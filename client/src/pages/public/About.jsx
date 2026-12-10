import { ShieldCheck, Users, Building2, Target } from 'lucide-react';

const VALUES = [
  { icon: Target, title: 'Speed over red tape', desc: 'Every workflow on MediSync Care is designed to shorten the time between a need and a match.' },
  { icon: ShieldCheck, title: 'Verified, always', desc: 'Only registered, verified hospitals and blood banks can list beds or blood on the platform.' },
  { icon: Users, title: 'People first', desc: 'Donors and patients are never just database rows — every design decision starts with them.' },
];

export default function About() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="text-center">
        <h1 className="font-display text-4xl font-bold text-ink">About MediSync Care</h1>
        <p className="mx-auto mt-4 max-w-2xl text-slate-600">
          MediSync Care is a real-time hospital bed and blood resource management platform built to close
          the gap between hospitals, blood banks, donors, and patients during moments that can't wait.
        </p>
      </div>

      <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-3">
        {VALUES.map((v) => (
          <div key={v.title} className="rounded-2xl border border-slate-100 bg-white p-6 text-center shadow-card">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
              <v.icon className="h-6 w-6" />
            </div>
            <h3 className="mt-4 font-display text-lg font-semibold text-ink">{v.title}</h3>
            <p className="mt-2 text-sm text-slate-600">{v.desc}</p>
          </div>
        ))}
      </div>

      <div className="mt-16 rounded-2xl border border-slate-100 bg-white p-8 shadow-card">
        <div className="flex items-center gap-3">
          <Building2 className="h-6 w-6 text-brand-600" />
          <h2 className="font-display text-xl font-semibold text-ink">Built with hospitals, for hospitals</h2>
        </div>
        <p className="mt-3 leading-relaxed text-slate-600">
          Every hospital on the network manages its own beds and blood inventory through a dedicated staff
          dashboard, with real-time updates propagated instantly to every patient searching nearby. Nothing
          is guessed or estimated — availability shown to patients reflects what the hospital's own team has
          confirmed, moments ago.
        </p>
      </div>
    </div>
  );
}
