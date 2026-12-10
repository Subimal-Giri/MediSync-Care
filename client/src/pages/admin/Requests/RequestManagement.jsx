import { useEffect, useState } from 'react';
import { toast } from 'sonner';
import { ListChecks } from 'lucide-react';
import BloodRequestCard from '../../../components/requests/BloodRequestCard.jsx';
import BedRequestCard from '../../../components/requests/BedRequestCard.jsx';
import Button from '../../../components/common/Button.jsx';
import Loader from '../../../components/common/Loader.jsx';
import EmptyState from '../../../components/common/EmptyState.jsx';
import { bloodService } from '../../../services/bloodService';
import { bedService } from '../../../services/bedService';

export default function RequestManagement() {
  const [tab, setTab] = useState('blood');
  const [bloodRequests, setBloodRequests] = useState([]);
  const [bedRequests, setBedRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState(null);

  function load() {
    setLoading(true);
    Promise.all([
      bloodService.requests.pending({ limit: 20 }),
      bedService.requests.mine ? Promise.resolve({ data: [] }) : Promise.resolve({ data: [] }),
    ]).then(([br]) => setBloodRequests(br.data || [])).finally(() => setLoading(false));
  }
  useEffect(load, []);

  async function approveBlood(id) {
    setBusyId(id);
    try { await bloodService.requests.approve(id); toast.success('Approved'); load(); }
    catch (err) { toast.error(err.response?.data?.message || 'Could not approve'); }
    finally { setBusyId(null); }
  }
  async function rejectBlood(id) {
    setBusyId(id);
    try { await bloodService.requests.reject(id, 'Reviewed by admin'); toast.success('Rejected'); load(); }
    finally { setBusyId(null); }
  }

  return (
    <div>
      <h1 className="mb-6 flex items-center gap-2 font-display text-2xl font-bold text-ink">
        <ListChecks className="h-6 w-6 text-brand-500" /> Requests
      </h1>

      <div className="mb-6 flex gap-2">
        <Button variant={tab === 'blood' ? 'primary' : 'secondary'} size="sm" onClick={() => setTab('blood')}>Blood Requests</Button>
        <Button variant={tab === 'bed' ? 'primary' : 'secondary'} size="sm" onClick={() => setTab('bed')}>Bed Requests</Button>
      </div>

      {tab === 'blood' && (
        loading ? <Loader /> : bloodRequests.length === 0 ? <EmptyState message="No pending blood requests" /> : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {bloodRequests.map((r) => (
              <BloodRequestCard
                key={r._id}
                request={r}
                actions={r.status === 'PENDING' && (
                  <>
                    <Button size="sm" onClick={() => approveBlood(r._id)} isLoading={busyId === r._id}>Approve</Button>
                    <Button size="sm" variant="secondary" onClick={() => rejectBlood(r._id)} isLoading={busyId === r._id}>Reject</Button>
                  </>
                )}
              />
            ))}
          </div>
        )
      )}

      {tab === 'bed' && (
        <EmptyState message="Manage bed requests from the Hospital Staff or Bed Management panels" hint="This view shows blood requests only; bed approvals are hospital-scoped" />
      )}
    </div>
  );
}
