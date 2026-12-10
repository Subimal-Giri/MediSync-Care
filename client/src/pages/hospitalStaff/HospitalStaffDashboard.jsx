import { useEffect, useState } from 'react';
import { BedDouble, ListChecks, Building2 } from 'lucide-react';
import StatCard from '../../components/dashboard/StatCard.jsx';
import BedAvailabilityWidget from '../../components/beds/BedAvailabilityWidget.jsx';
import Loader from '../../components/common/Loader.jsx';
import { hospitalService } from '../../services/hospitalService';
import { bedService } from '../../services/bedService';
import api from '../../services/api';

export default function HospitalStaffDashboard() {
  const [hospitals, setHospitals] = useState([]);
  const [availability, setAvailability] = useState([]);
  const [pendingCount, setPendingCount] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const list = await hospitalService.list({ limit: 5 });
        setHospitals(list.data || []);
        const avail = await api.get('/beds/available').then((r) => r.data.data.beds);
        const grouped = {};
        avail.forEach((b) => { grouped[b.bedType] = (grouped[b.bedType] || 0) + 1; });
        setAvailability(Object.entries(grouped).map(([bedType, count]) => ({ bedType, count })));
        const pending = await bedService.requests.pending({ limit: 1 });
        setPendingCount(pending.pagination?.total ?? 0);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  if (loading) return <Loader label="Loading hospital overview…" />;

  return (
    <div>
      <h1 className="mb-6 font-display text-2xl font-bold text-ink">Hospital Staff Overview</h1>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard label="Managed Hospitals" value={hospitals.length} icon={Building2} tone="blue" />
        <StatCard label="Available Beds" value={availability.reduce((sum, a) => sum + a.count, 0)} icon={BedDouble} tone="green" />
        <StatCard label="Pending Requests" value={pendingCount} icon={ListChecks} tone="amber" />
      </div>

      <div className="mt-8">
        <h2 className="mb-3 font-display text-lg font-semibold text-ink">Bed Availability by Type</h2>
        <BedAvailabilityWidget summary={availability} />
      </div>
    </div>
  );
}
