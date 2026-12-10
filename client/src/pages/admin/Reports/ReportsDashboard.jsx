import { useEffect, useState } from 'react';
import { BarChart3 } from 'lucide-react';
import BloodStockChart from '../../../components/dashboard/BloodStockChart.jsx';
import BedOccupancyChart from '../../../components/dashboard/BedOccupancyChart.jsx';
import RequestTrendsChart from '../../../components/dashboard/RequestTrendsChart.jsx';
import Loader from '../../../components/common/Loader.jsx';
import { reportService } from '../../../services/reportService';

export default function ReportsDashboard() {
  const [blood, setBlood] = useState([]);
  const [bed, setBed] = useState([]);
  const [trends, setTrends] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([reportService.blood(), reportService.beds(), reportService.requests(60)])
      .then(([b, bd, t]) => {
        setBlood(b);
        const map = new Map();
        (bd || []).forEach((r) => map.set(r.status, (map.get(r.status) || 0) + r.count));
        setBed(Array.from(map.entries()).map(([status, count]) => ({ status, count })));
        setTrends(t);
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <Loader label="Building reports…" />;

  return (
    <div>
      <h1 className="mb-6 flex items-center gap-2 font-display text-2xl font-bold text-ink">
        <BarChart3 className="h-6 w-6 text-brand-500" /> Reports & Analytics
      </h1>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <BloodStockChart data={blood} />
        <BedOccupancyChart data={bed} />
      </div>
      <div className="mt-6">
        <RequestTrendsChart data={trends} />
      </div>
    </div>
  );
}
