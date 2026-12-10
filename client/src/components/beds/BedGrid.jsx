import BedCard from './BedCard.jsx';
import EmptyState from '../common/EmptyState.jsx';

export default function BedGrid({ beds = [] }) {
  if (beds.length === 0) return <EmptyState message="No beds found" />;
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {beds.map((bed) => <BedCard key={bed._id} bed={bed} />)}
    </div>
  );
}
