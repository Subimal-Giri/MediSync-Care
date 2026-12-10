import { Link } from 'react-router-dom';
import { HeartPulse, MapPin, Clock, ShieldCheck } from 'lucide-react';

export default function ReceiveBlood() {
  return (
    <div>
      <section className="bg-gradient-to-b from-brand-50 to-white px-4 py-16 text-center sm:px-6 lg:px-8">
        <span className="inline-flex items-center gap-2 rounded-full bg-brand-100 px-4 py-1.5 text-xs font-semibold text-brand-700">
          <HeartPulse className="h-3.5 w-3.5" /> Real-time matching across verified hospitals
        </span>
        <h1 className="mx-auto mt-5 max-w-2xl font-display text-4xl font-bold text-ink">
          Request blood when you need it most
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-slate-600">
          Search nearby hospitals ranked by distance and live blood stock, then submit a request directly —
          blood bank staff review and approve it in real time.
        </p>
        <div className="mt-8 flex justify-center gap-3">
          <Link to="/register" className="rounded-full bg-brand-500 px-6 py-3.5 text-sm font-semibold text-white hover:bg-brand-600">
            Create an Account
          </Link>
          <Link to="/emergency" className="rounded-full border border-slate-200 bg-white px-6 py-3.5 text-sm font-semibold text-ink hover:bg-slate-50">
            Emergency Search (no login)
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
          <Step icon={MapPin} title="1. Search nearby" desc="We rank hospitals by distance, available stock of your blood group, and current ICU capacity." />
          <Step icon={ShieldCheck} title="2. Submit your request" desc="Fill in urgency, units required, and doctor reference — staff are notified instantly." />
          <Step icon={Clock} title="3. Get matched fast" desc="Track approval and fulfillment status live, right from your dashboard." />
        </div>
      </section>
    </div>
  );
}

function Step({ icon: Icon, title, desc }) {
  return (
    <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-card">
      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-600"><Icon className="h-5 w-5" /></div>
      <h3 className="mt-4 font-display text-base font-semibold text-ink">{title}</h3>
      <p className="mt-2 text-sm text-slate-600">{desc}</p>
    </div>
  );
}
