import { classNames } from '../../utils/helpers';

const TONES = {
  brand: 'bg-brand-50 text-brand-600',
  green: 'bg-green-50 text-green-600',
  blue: 'bg-blue-50 text-blue-600',
  amber: 'bg-amber-50 text-amber-600',
  slate: 'bg-slate-100 text-slate-600',
};

export default function StatCard({ label, value, icon: Icon, tone = 'brand', trend }) {
  return (
    <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-card">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-slate-500">{label}</p>
          <p className="mt-2 font-display text-3xl font-bold text-ink">{value}</p>
          {trend && <p className={classNames('mt-1 text-xs font-medium', trend.startsWith('-') ? 'text-red-500' : 'text-green-600')}>{trend}</p>}
        </div>
        {Icon && (
          <span className={classNames('flex h-11 w-11 items-center justify-center rounded-xl', TONES[tone])}>
            <Icon className="h-5 w-5" />
          </span>
        )}
      </div>
    </div>
  );
}
