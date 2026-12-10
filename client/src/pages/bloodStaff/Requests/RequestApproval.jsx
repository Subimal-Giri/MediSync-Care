import { useEffect, useState } from 'react';
import { toast } from 'sonner';
import { ListChecks } from 'lucide-react';
import BloodRequestCard from '../../../components/requests/BloodRequestCard.jsx';
import Button from '../../../components/common/Button.jsx';
import Loader from '../../../components/common/Loader.jsx';
import EmptyState from '../../../components/common/EmptyState.jsx';
import Pagination from '../../../components/common/Pagination.jsx';
import { bloodService } from '../../../services/bloodService';

export default function RequestApproval() {
  const [data, setData] = useState({ data: [], pagination: { page: 1, totalPages: 1 } });
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [busyId, setBusyId] = useState(null);

  function load() {
    setLoading(true);
    bloodService.requests.pending({ page, limit: 10 }).then(setData).finally(() => setLoading(false));
  }
  useEffect(load, [page]);

  async function handleApprove(id) {
    setBusyId(id);
    try {
      await bloodService.requests.approve(id);
      toast.success('Request approved and units reserved');
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not approve — check available stock');
    } finally {
      setBusyId(null);
    }
  }

  async function handleReject(id) {
    setBusyId(id);
    try {
      await bloodService.requests.reject(id, 'Insufficient stock or ineligible request');
      toast.success('Request rejected');
      load();
    } finally {
      setBusyId(null);
    }
  }

  async function handleFulfill(id) {
    setBusyId(id);
    try {
      await bloodService.requests.fulfill(id);
      toast.success('Request marked as fulfilled');
      load();
    } finally {
      setBusyId(null);
    }
  }

  return (
    <div>
      <h1 className="mb-6 flex items-center gap-2 font-display text-2xl font-bold text-ink">
        <ListChecks className="h-6 w-6 text-brand-500" /> Blood Requests
      </h1>

      {loading ? <Loader /> : data.data.length === 0 ? <EmptyState message="No pending blood requests" /> : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {data.data.map((r) => (
            <BloodRequestCard
              key={r._id}
              request={r}
              actions={
                r.status === 'PENDING' ? (
                  <>
                    <Button size="sm" onClick={() => handleApprove(r._id)} isLoading={busyId === r._id}>Approve</Button>
                    <Button size="sm" variant="secondary" onClick={() => handleReject(r._id)} isLoading={busyId === r._id}>Reject</Button>
                  </>
                ) : r.status === 'RESERVED' ? (
                  <Button size="sm" onClick={() => handleFulfill(r._id)} isLoading={busyId === r._id}>Mark Fulfilled</Button>
                ) : null
              }
            />
          ))}
        </div>
      )}
      <div className="mt-4"><Pagination page={data.pagination.page} totalPages={data.pagination.totalPages} onPageChange={setPage} /></div>
    </div>
  );
}
