import { formatDate } from '../../utils/formatters';
import BloodGroupBadge from '../blood/BloodGroupBadge.jsx';
import RequestStatusBadge from './RequestStatusBadge.jsx';
import UrgencyBadge from './UrgencyBadge.jsx';

export default function BloodRequestCard({ request, actions }) {
  return (
    <div className="rounded-xl border border-slate-100 bg-white p-4">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <BloodGroupBadge group={request.bloodGroup} size="sm" />
          <div>
            <p className="text-sm font-semibold text-ink">{request.unitsRequired} unit(s) · {request.hospital?.name}</p>
            <p className="text-xs text-slate-400">Needed by {formatDate(request.requiredDate)}</p>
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
