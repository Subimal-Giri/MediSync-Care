import { BedDouble } from 'lucide-react';
import Badge from '../common/Badge.jsx';
import { BED_STATUS_COLORS } from '../../utils/bedStatuses';

export default function BedCard({ bed }) {
  return (
    <div className="flex items-center justify-between rounded-xl border border-slate-100 bg-white p-4">
      <div className="flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-50 text-slate-500">
          <BedDouble className="h-5 w-5" />
        </span>
        <div>
          <p className="text-sm font-semibold text-ink">{bed.bedNumber}</p>
          <p className="text-xs text-slate-400">{bed.bedType} · {bed.ward || 'General Ward'}</p>
        </div>
      </div>
      <Badge className={BED_STATUS_COLORS[bed.status]}>{bed.status.replace('_', ' ')}</Badge>
    </div>
  );
}
