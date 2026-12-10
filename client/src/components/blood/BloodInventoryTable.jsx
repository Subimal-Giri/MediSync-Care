import DataTable from '../common/DataTable.jsx';
import BloodGroupBadge from './BloodGroupBadge.jsx';
import Badge from '../common/Badge.jsx';

export default function BloodInventoryTable({ inventory = [], isLoading }) {
  const columns = [
    { key: 'bloodGroup', header: 'Group', render: (r) => <BloodGroupBadge group={r.bloodGroup} size="sm" /> },
    { key: 'hospital', header: 'Hospital', render: (r) => r.hospital?.name || '—' },
    { key: 'unitsAvailable', header: 'Available' },
    { key: 'unitsReserved', header: 'Reserved' },
    {
      key: 'status', header: 'Status',
      render: (r) => (
        <Badge className={r.unitsAvailable < r.minimumThreshold ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'}>
          {r.unitsAvailable < r.minimumThreshold ? 'Low Stock' : 'Healthy'}
        </Badge>
      ),
    },
  ];
  return <DataTable columns={columns} rows={inventory} isLoading={isLoading} emptyMessage="No inventory records" />;
}
