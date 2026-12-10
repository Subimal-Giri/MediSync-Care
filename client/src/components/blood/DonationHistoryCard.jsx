import Badge from '../common/Badge.jsx';
import BloodGroupBadge from './BloodGroupBadge.jsx';
import { formatDate } from '../../utils/formatters';
import { STATUS_COLORS } from '../../utils/requestStatuses';

export default function DonationHistoryCard({ donation }) {
  return (
    <div className="flex items-center justify-between rounded-xl border border-slate-100 bg-white p-4">
      <div className="flex items-center gap-3">
        <BloodGroupBadge group={donation.bloodGroup} size="sm" />
        <div>
          <p className="text-sm font-semibold text-ink">{donation.hospital?.name || 'Hospital'}</p>
          <p className="text-xs text-slate-400">{formatDate(donation.donationDate)}</p>
        </div>
      </div>
      <Badge className={STATUS_COLORS[donation.verificationStatus] || 'bg-slate-100 text-slate-600'}>
        {donation.verificationStatus.replace('_', ' ')}
      </Badge>
    </div>
  );
}
