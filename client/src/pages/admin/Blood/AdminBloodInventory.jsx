import { useEffect, useState } from 'react';
import { Droplet, AlertTriangle } from 'lucide-react';
import BloodInventoryTable from '../../../components/blood/BloodInventoryTable.jsx';
import EmptyState from '../../../components/common/EmptyState.jsx';
import { bloodService } from '../../../services/bloodService';

export default function AdminBloodInventory() {
  const [inventory, setInventory] = useState([]);
  const [lowStock, setLowStock] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([bloodService.availability({}), bloodService.units.lowStock()])
      .then(([inv, low]) => { setInventory(inv); setLowStock(low); })
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      <h1 className="mb-6 flex items-center gap-2 font-display text-2xl font-bold text-ink">
        <Droplet className="h-6 w-6 text-brand-500" /> Blood Inventory (All Hospitals)
      </h1>

      {lowStock.length > 0 && (
        <div className="mb-6 rounded-2xl border border-red-100 bg-red-50 p-4">
          <p className="flex items-center gap-2 text-sm font-semibold text-red-700">
            <AlertTriangle className="h-4 w-4" /> {lowStock.length} inventory item(s) below minimum threshold
          </p>
          <ul className="mt-2 space-y-1 text-sm text-red-600">
            {lowStock.slice(0, 5).map((item) => (
              <li key={item._id}>{item.bloodGroup} at {item.hospital?.name} — {item.unitsAvailable} units left</li>
            ))}
          </ul>
        </div>
      )}

      <BloodInventoryTable inventory={inventory} isLoading={loading} />
      {!loading && inventory.length === 0 && <EmptyState message="No blood inventory records yet" />}
    </div>
  );
}
