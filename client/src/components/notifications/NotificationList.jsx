import { timeAgo } from '../../utils/formatters';
import EmptyState from '../common/EmptyState.jsx';
import { classNames } from '../../utils/helpers';

export default function NotificationList({ items = [], onMarkRead }) {
  if (items.length === 0) return <EmptyState message="You're all caught up" hint="New notifications will appear here" />;
  return (
    <ul className="divide-y divide-slate-100">
      {items.map((n) => (
        <li
          key={n._id}
          onClick={() => !n.isRead && onMarkRead?.(n._id)}
          className={classNames('cursor-pointer px-4 py-3 transition-colors hover:bg-slate-50', !n.isRead && 'bg-brand-50/40')}
        >
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-sm font-semibold text-ink">{n.title}</p>
              <p className="mt-0.5 text-sm text-slate-500">{n.message}</p>
            </div>
            {!n.isRead && <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-brand-500" />}
          </div>
          <p className="mt-1 text-xs text-slate-400">{timeAgo(n.createdAt)}</p>
        </li>
      ))}
    </ul>
  );
}
