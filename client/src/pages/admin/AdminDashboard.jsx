import { useEffect, useState } from 'react';
import { Users, Building2, BedDouble, Droplet, ClipboardList, AlertTriangle } from 'lucide-react';
import StatCard from '../../components/dashboard/StatCard.jsx';
import BloodStockChart from '../../components/dashboard/BloodStockChart.jsx';
import BedOccupancyChart from '../../components/dashboard/BedOccupancyChart.jsx';
import RequestTrendsChart from '../../components/dashboard/RequestTrendsChart.jsx';
import RecentActivityFeed from '../../components/dashboard/RecentActivityFeed.jsx';
import Loader from '../../components/common/Loader.jsx';
import { reportService } from '../../services/reportService';
import api from '../../services/api';

export default function AdminDashboard() {
  const [summary, setSummary] = useState(null);
  const [bloodChart, setBloodChart] = useState([]);
  const [bedChart, setBedChart] = useState([]);
  const [trends, setTrends] = useState(null);
  const [activity, setActivity] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const [s, blood, bed, req, act] = await Promise.all([
          reportService.dashboard(),
          reportService.blood(),
          reportService.beds(),
          reportService.requests(30),
          api.get('/admin/activity-logs', { params: { limit: 6 } }).then((r) => r.data.data.data),
        ]);
        setSummary(s);
        setBloodChart(blood);
        setBedChart(aggregateBedStatus(bed));
        setTrends(req);
        setActivity(act);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  if (loading) return <Loader label="Loading admin dashboard…" />;

  return (
    <div>
      <h1 className="mb-6 font-display text-2xl font-bold text-ink">Admin Overview</h1>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        <StatCard label="Hospitals" value={summary.totalHospitals} icon={Building2} tone="blue" />
        <StatCard label="Users" value={summary.totalUsers} icon={Users} tone="brand" />
        <StatCard label="Beds Available" value={summary.availableBeds} icon={BedDouble} tone="green" />
        <StatCard label="Blood Units" value={summary.availableBlood} icon={Droplet} tone="brand" />
        <StatCard label="Pending Requests" value={summary.pendingBloodRequests + summary.pendingBedRequests} icon={ClipboardList} tone="amber" />
        <StatCard label="Emergencies" value={summary.emergencyBedRequests} icon={AlertTriangle} tone={summary.emergencyBedRequests > 0 ? 'brand' : 'slate'} />
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
        <BloodStockChart data={bloodChart} />
        <BedOccupancyChart data={bedChart} />
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2"><RequestTrendsChart data={trends} /></div>
        <RecentActivityFeed items={activity} />
      </div>
    </div>
  );
}

function aggregateBedStatus(rows) {
  const map = new Map();
  (rows || []).forEach((r) => map.set(r.status, (map.get(r.status) || 0) + r.count));
  return Array.from(map.entries()).map(([status, count]) => ({ status, count }));
}
