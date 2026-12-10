import { formatDate } from '../../utils/formatters';
import RequestStatusBadge from './RequestStatusBadge.jsx';
import UrgencyBadge from './UrgencyBadge.jsx';
import { BedDouble } from 'lucide-react';

export default function BedRequestCard({ request, actions }) {
  return (
    <div className="rounded-xl border border-slate-100 bg-white p-4">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-50 text-slate-500">
            <BedDouble className="h-4 w-4" />
          </span>
          <div>
            <p className="text-sm font-semibold text-ink">{request.bedType} · {request.hospital?.name}</p>
            <p className="text-xs text-slate-400">Needed from {formatDate(request.requiredFrom)}</p>
          </div>
        </div>
        <div className="flex flex-col items-end gap-1.5">
          <RequestStatusBadge status={request.status} />
          <UrgencyBadge urgency={request.urgency} />
        </div>
      </div>
      <p className="mt-3 text-sm text-slate-600">{request.reason}</p>
      {actions && <div className="mt-3 flex gap-2">{actions}</div>}
    </div>
  );
}
