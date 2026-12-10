import BloodGroupBadge from './BloodGroupBadge.jsx';

export default function BloodAvailabilityCard({ bloodGroup, units }) {
  const low = units < 10;
  return (
    <div className="flex items-center justify-between rounded-xl border border-slate-100 bg-white p-4">
      <div className="flex items-center gap-3">
        <BloodGroupBadge group={bloodGroup} />
        <div>
          <p className="text-sm font-semibold text-ink">{bloodGroup}</p>
          <p className="text-xs text-slate-400">Blood Group</p>
        </div>
      </div>
      <div className="text-right">
        <p className={`font-display text-xl font-bold ${low ? 'text-red-500' : 'text-ink'}`}>{units}</p>
        <p className="text-[11px] text-slate-400">units</p>
      </div>
    </div>
  );
}
