import { MapPin, BedDouble, Droplet, ShieldCheck } from 'lucide-react';
import { formatDistance } from '../../utils/formatters';
import Button from '../common/Button.jsx';

export default function HospitalCard({ result, onSelect }) {
  const { hospital, distanceKm, availableBeds, availableBlood, matchScore, icuBeds } = result;
  return (
    <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-card transition-shadow hover:shadow-lg">
      <div className="flex items-start justify-between">
        <div>
          <h3 className="font-display text-base font-semibold text-ink">{hospital.name}</h3>
          <p className="mt-1 flex items-center gap-1 text-xs text-slate-500">
            <MapPin className="h-3.5 w-3.5" /> {hospital.address}, {hospital.city}
          </p>
        </div>
        <MatchBadge score={matchScore} />
      </div>

      <div className="mt-4 grid grid-cols-3 gap-3 text-center">
        <Metric label="Distance" value={formatDistance(distanceKm)} />
        <Metric label="Beds" value={availableBeds} icon={BedDouble} />
        <Metric label="ICU" value={icuBeds ?? '-'} icon={ShieldCheck} />
      </div>

      {availableBlood !== undefined && (
        <div className="mt-3 flex items-center gap-1.5 rounded-lg bg-brand-50 px-3 py-2 text-xs font-medium text-brand-700">
          <Droplet className="h-3.5 w-3.5" /> {availableBlood} units of matching blood group available
        </div>
      )}

      <Button className="mt-4 w-full" size="sm" onClick={() => onSelect?.(hospital)}>
        View & Request
      </Button>
    </div>
  );
}

function Metric({ label, value, icon: Icon }) {
  return (
    <div className="rounded-lg bg-slate-50 py-2">
      <p className="flex items-center justify-center gap-1 text-sm font-semibold text-ink">
        {Icon && <Icon className="h-3.5 w-3.5 text-slate-400" />}
        {value}
      </p>
      <p className="text-[11px] text-slate-400">{label}</p>
    </div>
  );
}

function MatchBadge({ score }) {
  const tone = score >= 75 ? 'bg-green-100 text-green-700' : score >= 45 ? 'bg-amber-100 text-amber-700' : 'bg-slate-100 text-slate-600';
  return <span className={`rounded-full px-2.5 py-1 text-xs font-bold ${tone}`}>{score}% match</span>;
}
