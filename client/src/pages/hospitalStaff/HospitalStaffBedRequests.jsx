import { useEffect, useState } from 'react';
import { toast } from 'sonner';
import { ListChecks } from 'lucide-react';
import BedRequestCard from '../../components/requests/BedRequestCard.jsx';
import Button from '../../components/common/Button.jsx';
import Loader from '../../components/common/Loader.jsx';
import EmptyState from '../../components/common/EmptyState.jsx';
import { bedService } from '../../services/bedService';

export default function HospitalStaffBedRequests() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState(null);

  function load() {
    setLoading(true);
    bedService.requests.pending({ limit: 20 }).then((res) => setRequests(res.data)).finally(() => setLoading(false));
  }
  useEffect(load, []);

  async function approve(id) {
    setBusyId(id);
    try { await bedService.requests.approve(id); toast.success('Bed reserved for patient'); load(); }
    catch (err) { toast.error(err.response?.data?.message || 'Could not approve'); }
    finally { setBusyId(null); }
  }
  async function reject(id) {
    setBusyId(id);
    try { await bedService.requests.reject(id, 'No suitable bed currently available'); toast.success('Rejected'); load(); }
    finally { setBusyId(null); }
  }
  async function allocate(id) {
    setBusyId(id);
    try { await bedService.requests.allocate(id); toast.success('Patient checked in'); load(); }
    finally { setBusyId(null); }
  }

  return (
    <div>
      <h1 className="mb-6 flex items-center gap-2 font-display text-2xl font-bold text-ink">
        <ListChecks className="h-6 w-6 text-brand-500" /> Bed Requests
      </h1>

      {loading ? <Loader /> : requests.length === 0 ? <EmptyState message="No bed requests found" /> : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {requests.map((r) => (
            <BedRequestCard
              key={r._id}
              request={r}
              actions={
                r.status === 'PENDING' ? (
                  <>
                    <Button size="sm" onClick={() => approve(r._id)} isLoading={busyId === r._id}>Approve</Button>
                    <Button size="sm" variant="secondary" onClick={() => reject(r._id)} isLoading={busyId === r._id}>Reject</Button>
                  </>
                ) : r.status === 'APPROVED' ? (
                  <Button size="sm" onClick={() => allocate(r._id)} isLoading={busyId === r._id}>Check In Patient</Button>
                ) : null
              }
            />
          ))}
        </div>
      )}
    </div>
  );
}
