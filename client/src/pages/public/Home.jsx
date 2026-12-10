import { Link } from 'react-router-dom';
import {
  Droplet, BedDouble, ShieldCheck, Clock, MapPin, ArrowRight, HeartPulse,
  Building2, Users, Activity, PhoneCall, CheckCircle2,
} from 'lucide-react';

const STATS = [
  { label: 'Partner Hospitals', value: '120+', icon: Building2 },
  { label: 'Registered Donors', value: '48,000+', icon: Users },
  { label: 'Lives Supported', value: '15,600+', icon: HeartPulse },
  { label: 'Avg. Match Time', value: '< 4 min', icon: Activity },
];

const FEATURES = [
  {
    icon: MapPin,
    title: 'Intelligent Hospital Matching',
    desc: 'Our algorithm ranks nearby hospitals by distance, bed availability, and blood stock — so you always see the best option first, not just the closest.',
  },
  {
    icon: Clock,
    title: 'Real-Time Availability',
    desc: 'Bed and blood inventory update live across the network. No more calling five hospitals to ask what everyone already knows is out of date.',
  },
  {
    icon: ShieldCheck,
    title: 'Tamper-Evident Audit Trail',
    desc: 'Every donation, request, and allocation is recorded on a verifiable hash-chain, giving hospitals and regulators a transparent history they can trust.',
  },
  {
    icon: Droplet,
    title: 'Donor & Receiver in One Account',
    desc: 'Sign up once. Donate blood when you can, request it when you need it — MediSync Care handles both sides of the same emergency.',
  },
];

const STEPS = [
  { title: 'Create your account', desc: 'Register as a donor, a receiver, or both in under two minutes.' },
  { title: 'Search or request', desc: 'Find nearby hospitals with available beds or blood, ranked by real-time match score.' },
  { title: 'Get matched & notified', desc: 'Hospital staff verify and approve your request — you get notified instantly, in real time.' },
];

export default function Home() {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-brand-50 via-white to-white">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:py-24 lg:px-8">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-brand-100 px-4 py-1.5 text-xs font-semibold text-brand-700">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-500" /> Live across 120+ hospitals
            </span>
            <h1 className="mt-5 font-display text-4xl font-extrabold leading-tight text-ink sm:text-5xl">
              Every second counts.<br />
              <span className="text-brand-600">Find blood and beds, instantly.</span>
            </h1>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-slate-600">
              MediSync Care connects donors, patients, and hospitals on one real-time platform —
              so a critical need never waits on a phone call that goes unanswered.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/emergency" className="inline-flex items-center gap-2 rounded-full bg-brand-500 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-brand-500/25 hover:bg-brand-600">
                <PhoneCall className="h-4 w-4" /> Emergency Search
              </Link>
              <Link to="/register" className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-6 py-3.5 text-sm font-semibold text-ink hover:bg-slate-50">
                Become a Donor <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="mt-8 flex items-center gap-6 text-sm text-slate-500">
              <span className="flex items-center gap-1.5"><CheckCircle2 className="h-4 w-4 text-green-500" /> Free to use</span>
              <span className="flex items-center gap-1.5"><CheckCircle2 className="h-4 w-4 text-green-500" /> Verified hospitals only</span>
            </div>
          </div>

          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <HeroStatCard icon={Droplet} label="O- units nearby" value="86" tone="bg-brand-500" />
              <HeroStatCard icon={BedDouble} label="ICU beds free" value="23" tone="bg-blue-600" className="mt-8" />
              <HeroStatCard icon={Clock} label="Avg. response" value="3.8 min" tone="bg-emerald-600" />
              <HeroStatCard icon={ShieldCheck} label="Verified hospitals" value="120+" tone="bg-amber-500" className="mt-8" />
            </div>
          </div>
        </div>
      </section>

      {/* Stats bar */}
      <section className="border-y border-slate-100 bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 py-10 sm:px-6 lg:grid-cols-4 lg:px-8">
          {STATS.map((s) => (
            <div key={s.label} className="text-center">
              <div className="mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                <s.icon className="h-5 w-5" />
              </div>
              <p className="font-display text-2xl font-bold text-ink">{s.value}</p>
              <p className="text-sm text-slate-500">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-bold text-ink">Built for the moments that matter most</h2>
          <p className="mt-3 text-slate-600">A single, reliable source of truth for hospital resources — for patients, donors, and staff alike.</p>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2">
          {FEATURES.map((f) => (
            <div key={f.title} className="rounded-2xl border border-slate-100 bg-white p-6 shadow-card transition-shadow hover:shadow-lg">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                <f.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-display text-lg font-semibold text-ink">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="bg-ink py-20 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-display text-3xl font-bold">How MediSync Care works</h2>
            <p className="mt-3 text-slate-300">From sign-up to a matched hospital in three simple steps.</p>
          </div>
          <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-3">
            {STEPS.map((step, i) => (
              <div key={step.title} className="relative rounded-2xl border border-white/10 bg-white/5 p-6">
                <span className="font-display text-4xl font-extrabold text-brand-500">0{i + 1}</span>
                <h3 className="mt-3 font-display text-lg font-semibold">{step.title}</h3>
                <p className="mt-2 text-sm text-slate-300">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-brand-500 px-8 py-14 text-center text-white sm:px-16">
          <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-white/10 blur-2xl" />
          <div className="absolute -bottom-20 -left-10 h-56 w-56 rounded-full bg-white/10 blur-2xl" />
          <h2 className="relative font-display text-3xl font-bold sm:text-4xl">Your donation could be someone's second chance.</h2>
          <p className="relative mx-auto mt-3 max-w-xl text-brand-50">
            Join thousands of donors already saving lives through MediSync Care's verified hospital network.
          </p>
          <div className="relative mt-8 flex flex-wrap justify-center gap-3">
            <Link to="/register" className="rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-brand-600 hover:bg-brand-50">
              Sign Up to Donate
            </Link>
            <Link to="/receive-blood" className="rounded-full border border-white/40 px-6 py-3.5 text-sm font-semibold text-white hover:bg-white/10">
              Request Blood Now
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

function HeroStatCard({ icon: Icon, label, value, tone, className }) {
  return (
    <div className={`rounded-2xl border border-slate-100 bg-white p-5 shadow-card ${className || ''}`}>
      <span className={`flex h-10 w-10 items-center justify-center rounded-xl text-white ${tone}`}>
        <Icon className="h-5 w-5" />
      </span>
      <p className="mt-3 font-display text-2xl font-bold text-ink">{value}</p>
      <p className="text-xs text-slate-500">{label}</p>
    </div>
  );
}
