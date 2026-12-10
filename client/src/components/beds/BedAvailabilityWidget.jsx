export default function BedAvailabilityWidget({ summary = [] }) {
  // summary: [{ bedType, count }]
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      {summary.map((s) => (
        <div key={s.bedType} className="rounded-xl border border-slate-100 bg-white p-4 text-center">
          <p className="font-display text-2xl font-bold text-brand-600">{s.count}</p>
          <p className="mt-1 text-xs font-medium text-slate-500">{s.bedType.replace('_', ' ')}</p>
        </div>
      ))}
    </div>
  );
}
