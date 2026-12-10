import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { HeartPulse, BedDouble, ArrowRight } from 'lucide-react';
import StatCard from '../../components/dashboard/StatCard.jsx';
import BloodRequestCard from '../../components/requests/BloodRequestCard.jsx';
import BedRequestCard from '../../components/requests/BedRequestCard.jsx';
import Loader from '../../components/common/Loader.jsx';
import EmptyState from '../../components/common/EmptyState.jsx';
import Button from '../../components/common/Button.jsx';
import { bloodService } from '../../services/bloodService';
import { bedService } from '../../services/bedService';
import { useAuth } from '../../hooks/useAuth';

export default function ReceiverDashboard() {
  const { user } = useAuth();
  const [bloodRequests, setBloodRequests] = useState([]);
  const [bedRequests, setBedRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const [br, bdr] = await Promise.all([
          bloodService.requests.mine({ limit: 3 }),
          bedService.requests.mine({ limit: 3 }),
        ]);
        setBloodRequests(br.data || []);
        setBedRequests(bdr.data || []);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  if (loading) return <Loader label="Loading your requests…" />;

  const activeCount = [...bloodRequests, ...bedRequests].filter((r) => !['FULFILLED', 'COMPLETED', 'REJECTED', 'CANCELLED'].includes(r.status)).length;

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-ink">Welcome back, {user?.name?.split(' ')[0]}</h1>
          <p className="text-sm text-slate-500">Track your blood and bed requests</p>
        </div>
        <div className="flex gap-2">
          <Link to="/receiver/find-blood"><Button variant="outline"><HeartPulse className="h-4 w-4" /> Request Blood</Button></Link>
          <Link to="/receiver/request-bed"><Button><BedDouble className="h-4 w-4" /> Request Bed</Button></Link>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard label="Active Requests" value={activeCount} icon={HeartPulse} tone="brand" />
        <StatCard label="Blood Requests" value={bloodRequests.length} icon={HeartPulse} tone="blue" />
        <StatCard label="Bed Requests" value={bedRequests.length} icon={BedDouble} tone="green" />
      </div>

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-2">
        <div>
          <div className="mb-3 flex items-center justify-between">
            <h2 className="font-display text-lg font-semibold text-ink">Blood Requests</h2>
            <Link to="/receiver/find-blood" className="flex items-center gap-1 text-sm font-medium text-brand-600 hover:underline">
              New request <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          {bloodRequests.length === 0 ? <EmptyState message="No blood requests yet" /> : (
            <div className="space-y-3">{bloodRequests.map((r) => <BloodRequestCard key={r._id} request={r} />)}</div>
          )}
        </div>
        <div>
          <div className="mb-3 flex items-center justify-between">
            <h2 className="font-display text-lg font-semibold text-ink">Bed Requests</h2>
            <Link to="/receiver/request-bed" className="flex items-center gap-1 text-sm font-medium text-brand-600 hover:underline">
              New request <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          {bedRequests.length === 0 ? <EmptyState message="No bed requests yet" /> : (
            <div className="space-y-3">{bedRequests.map((r) => <BedRequestCard key={r._id} request={r} />)}</div>
          )}
        </div>
      </div>
    </div>
  );
}
