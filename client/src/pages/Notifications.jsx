import { useEffect, useState } from 'react';
import { Bell, CheckCheck } from 'lucide-react';
import NotificationList from '../components/notifications/NotificationList.jsx';
import Button from '../components/common/Button.jsx';
import Loader from '../components/common/Loader.jsx';
import Pagination from '../components/common/Pagination.jsx';
import { notificationService } from '../services/notificationService';
import { useNotificationStore } from '../store/notificationStore';

export default function Notifications() {
  const [data, setData] = useState({ data: [], pagination: { page: 1, totalPages: 1 } });
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const setInitial = useNotificationStore((s) => s.setInitial);
  const markAllRead = useNotificationStore((s) => s.markAllRead);
  const markOneRead = useNotificationStore((s) => s.markOneRead);

  function load() {
    setLoading(true);
    notificationService.list({ page, limit: 15 }).then((res) => {
      setData(res);
      setInitial(res.data, res.unread);
    }).finally(() => setLoading(false));
  }
  useEffect(load, [page]);

  async function handleMarkRead(id) {
    await notificationService.markRead(id);
    markOneRead(id);
    setData((prev) => ({ ...prev, data: prev.data.map((n) => (n._id === id ? { ...n, isRead: true } : n)) }));
  }

  async function handleMarkAll() {
    await notificationService.markAllRead();
    markAllRead();
    setData((prev) => ({ ...prev, data: prev.data.map((n) => ({ ...n, isRead: true })) }));
  }

  return (
    <div className="mx-auto max-w-2xl">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="flex items-center gap-2 font-display text-2xl font-bold text-ink">
          <Bell className="h-6 w-6 text-brand-500" /> Notifications
        </h1>
        <Button size="sm" variant="secondary" onClick={handleMarkAll}><CheckCheck className="h-4 w-4" /> Mark all read</Button>
      </div>

      <div className="rounded-2xl border border-slate-100 bg-white shadow-card">
        {loading ? <Loader /> : <NotificationList items={data.data} onMarkRead={handleMarkRead} />}
      </div>
      <div className="mt-4"><Pagination page={data.pagination.page} totalPages={data.pagination.totalPages} onPageChange={setPage} /></div>
    </div>
  );
}
