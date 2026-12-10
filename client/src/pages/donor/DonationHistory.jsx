import { useEffect, useState } from 'react';
import DonationHistoryCard from '../../components/blood/DonationHistoryCard.jsx';
import Loader from '../../components/common/Loader.jsx';
import EmptyState from '../../components/common/EmptyState.jsx';
import Pagination from '../../components/common/Pagination.jsx';
import Breadcrumbs from '../../components/layout/Breadcrumbs.jsx';
import { donorService } from '../../services/donorService';

export default function DonationHistory() {
  const [data, setData] = useState({ data: [], pagination: { page: 1, totalPages: 1 } });
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);

  useEffect(() => {
    setLoading(true);
    donorService.donations.mine({ page, limit: 10 }).then(setData).finally(() => setLoading(false));
  }, [page]);

  return (
    <div>
      <Breadcrumbs items={[{ label: 'Overview', to: '/dashboard' }, { label: 'My Donations' }]} />
      <h1 className="mb-6 font-display text-2xl font-bold text-ink">My Donations</h1>

      {loading ? (
        <Loader />
      ) : data.data.length === 0 ? (
        <EmptyState message="No donations yet" hint="Submit your first donation request to see it here" />
      ) : (
        <>
          <div className="space-y-3">
            {data.data.map((d) => <DonationHistoryCard key={d._id} donation={d} />)}
          </div>
          <div className="mt-4">
            <Pagination page={data.pagination.page} totalPages={data.pagination.totalPages} onPageChange={setPage} />
          </div>
        </>
      )}
    </div>
  );
}
