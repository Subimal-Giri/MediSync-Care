import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ClipboardCheck, Warehouse, ListChecks, AlertTriangle } from 'lucide-react';
import StatCard from '../../components/dashboard/StatCard.jsx';
import BloodStockChart from '../../components/dashboard/BloodStockChart.jsx';
import Loader from '../../components/common/Loader.jsx';
import { donorService } from '../../services/donorService';
import { bloodService } from '../../services/bloodService';

export default function BloodStaffDashboard() {
  const [pendingDonations, setPendingDonations] = useState({ pagination: { total: 0 } });
  const [pendingRequests, setPendingRequests] = useState({ pagination: { total: 0 } });
  const [lowStock, setLowStock] = useState([]);
  const [chartData, setChartData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const [donations, requests, low, availability] = await Promise.all([
          donorService.donations.pending({ limit: 1 }),
          bloodService.requests.pending({ limit: 1 }),
          bloodService.units.lowStock(),
          bloodService.availability({}),
        ]);
        setPendingDonations(donations);
        setPendingRequests(requests);
        setLowStock(low);
        const grouped = {};
        (availability || []).forEach((row) => {
          grouped[row.bloodGroup] = (grouped[row.bloodGroup] || 0) + row.unitsAvailable;
        });
        setChartData(Object.entries(grouped).map(([bloodGroup, units]) => ({ bloodGroup, units })));
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  if (loading) return <Loader label="Loading blood bank overview…" />;

  return (
    <div>
      <h1 className="mb-6 font-display text-2xl font-bold text-ink">Blood Bank Overview</h1>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Link to="/blood-staff/donations"><StatCard label="Pending Donations" value={pendingDonations.pagination?.total ?? 0} icon={ClipboardCheck} tone="amber" /></Link>
        <Link to="/blood-staff/requests"><StatCard label="Pending Blood Requests" value={pendingRequests.pagination?.total ?? 0} icon={ListChecks} tone="blue" /></Link>
        <Link to="/blood-staff/inventory"><StatCard label="Low Stock Alerts" value={lowStock.length} icon={AlertTriangle} tone={lowStock.length > 0 ? 'brand' : 'green'} /></Link>
      </div>

      <div className="mt-8">
        <BloodStockChart data={chartData} />
      </div>
    </div>
  );
}
