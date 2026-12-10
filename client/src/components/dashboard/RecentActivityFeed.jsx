import { timeAgo } from '../../utils/formatters';
import EmptyState from '../common/EmptyState.jsx';

export default function RecentActivityFeed({ items = [] }) {
  if (items.length === 0) return <EmptyState message="No recent activity" />;
  return (
    <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-card">
      <h3 className="mb-4 font-display text-base font-semibold text-ink">Recent Activity</h3>
      <ul className="space-y-4">
        {items.map((item) => (
          <li key={item._id} className="flex gap-3">
            <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-brand-500" />
            <div>
              <p className="text-sm text-ink">
                <span className="font-medium">{item.performedBy?.name || 'System'}</span>{' '}
                {item.eventType.replaceAll('_', ' ').toLowerCase()}
              </p>
              <p className="text-xs text-slate-400">{timeAgo(item.createdAt)}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
