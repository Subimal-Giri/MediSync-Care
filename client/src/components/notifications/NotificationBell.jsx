import { Bell } from 'lucide-react';
import { useNotificationStore } from '../../store/notificationStore';

export default function NotificationBell({ onClick }) {
  const unreadCount = useNotificationStore((s) => s.unreadCount);
  return (
    <button onClick={onClick} className="relative rounded-full p-2 text-ink/60 hover:bg-slate-100">
      <Bell className="h-5 w-5" />
      {unreadCount > 0 && (
        <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-brand-500 text-[10px] font-bold text-white">
          {unreadCount > 9 ? '9+' : unreadCount}
        </span>
      )}
    </button>
  );
}
