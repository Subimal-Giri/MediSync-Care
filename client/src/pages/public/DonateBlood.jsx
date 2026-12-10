import { Link } from 'react-router-dom';
import { Droplet, Clock, ShieldCheck, HeartHandshake, CheckCircle2 } from 'lucide-react';
import { BLOOD_GROUPS } from '../../utils/bloodGroups';

const ELIGIBILITY = [
  'Aged between 18 and 65 years',
  'Weigh at least 50 kg',
  'Hemoglobin level of 12.5 g/dL or above',
  'No fever, infection, or recent surgery',
  'At least 90 days since your last whole-blood donation',
];

export default function DonateBlood() {
  return (
    <div>
      <section className="bg-gradient-to-b from-brand-50 to-white px-4 py-16 text-center sm:px-6 lg:px-8">
        <span className="inline-flex items-center gap-2 rounded-full bg-brand-100 px-4 py-1.5 text-xs font-semibold text-brand-700">
          <Droplet className="h-3.5 w-3.5" /> One donation can save up to 3 lives
        </span>
        <h1 className="mx-auto mt-5 max-w-2xl font-display text-4xl font-bold text-ink">
          Become a MediSync Care blood donor
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-slate-600">
          Register once, then donate at any verified hospital in the network whenever you're eligible —
          we'll even remind you when your next donation window opens.
        </p>
        <div className="mt-8 flex justify-center gap-3">
          <Link to="/register" className="rounded-full bg-brand-500 px-6 py-3.5 text-sm font-semibold text-white hover:bg-brand-600">
            Register as a Donor
          </Link>
          <Link to="/login" className="rounded-full border border-slate-200 bg-white px-6 py-3.5 text-sm font-semibold text-ink hover:bg-slate-50">
            I already have an account
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-2xl font-bold text-ink">Eligibility checklist</h2>
            <ul className="mt-5 space-y-3">
              {ELIGIBILITY.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-slate-600">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-green-500" /> {item}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-xs text-slate-400">
              Final eligibility is always confirmed by qualified medical staff at the donation site.
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl font-bold text-ink">Blood groups in demand</h2>
            <div className="mt-5 grid grid-cols-4 gap-3">
              {BLOOD_GROUPS.map((g) => (
                <div key={g} className="flex flex-col items-center justify-center rounded-xl border border-slate-100 bg-white py-4 shadow-card">
                  <span className="font-display text-xl font-bold text-brand-600">{g}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-3">
          <InfoCard icon={Clock} title="Takes ~10 minutes" desc="The actual donation itself is quick — most visits take under an hour start to finish." />
          <InfoCard icon={ShieldCheck} title="Safe & sterile" desc="All equipment is single-use and sterile, at every verified hospital in our network." />
          <InfoCard icon={HeartHandshake} title="Track your impact" desc="See your full donation history and the units you've contributed from your dashboard." />
        </div>
      </section>
    </div>
  );
}

function InfoCard({ icon: Icon, title, desc }) {
  return (
    <div className="rounded-2xl border border-slate-100 bg-white p-6 text-center shadow-card">
      <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-600"><Icon className="h-5 w-5" /></div>
      <h3 className="mt-3 font-display text-base font-semibold text-ink">{title}</h3>
      <p className="mt-2 text-sm text-slate-600">{desc}</p>
    </div>
  );
}
