import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Droplet, Calendar, Award, ArrowRight } from 'lucide-react';
import StatCard from '../../components/dashboard/StatCard.jsx';
import DonationHistoryCard from '../../components/blood/DonationHistoryCard.jsx';
import Loader from '../../components/common/Loader.jsx';
import EmptyState from '../../components/common/EmptyState.jsx';
import Button from '../../components/common/Button.jsx';
import { donorService } from '../../services/donorService';
import { formatDate } from '../../utils/formatters';
import { useAuth } from '../../hooks/useAuth';

export default function DonorDashboard() {
  const { user } = useAuth();
  const [profile, setProfile] = useState(null);
  const [donations, setDonations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const [profileRes, donationsRes] = await Promise.all([
          donorService.getProfile().catch(() => null),
          donorService.donations.mine({ limit: 5 }),
        ]);
        setProfile(profileRes);
        setDonations(donationsRes.data || []);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  if (loading) return <Loader label="Loading your donor overview…" />;

  const nextEligible = profile?.lastDonationDate
    ? new Date(new Date(profile.lastDonationDate).setDate(new Date(profile.lastDonationDate).getDate() + 90))
    : new Date();
  const isEligibleNow = nextEligible <= new Date();

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-ink">Welcome back, {user?.name?.split(' ')[0]}</h1>
          <p className="text-sm text-slate-500">Here's your donor summary</p>
        </div>
        <Link to="/donor/donate"><Button><Droplet className="h-4 w-4" /> Donate Blood</Button></Link>
      </div>

      {!profile && (
        <div className="mb-6 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
          Complete your donor profile (blood group, date of birth) to donate blood.{' '}
          <Link to="/profile" className="font-semibold underline">Complete profile</Link>
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard label="Total Donations" value={profile?.totalDonations ?? 0} icon={Award} tone="brand" />
        <StatCard label="Blood Group" value={profile?.bloodGroup || '—'} icon={Droplet} tone="blue" />
        <StatCard
          label={isEligibleNow ? 'Eligible Now' : 'Next Eligible'}
          value={isEligibleNow ? 'Yes' : formatDate(nextEligible)}
          icon={Calendar}
          tone={isEligibleNow ? 'green' : 'amber'}
        />
      </div>

      <div className="mt-8">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="font-display text-lg font-semibold text-ink">Recent Donations</h2>
          <Link to="/donor/history" className="flex items-center gap-1 text-sm font-medium text-brand-600 hover:underline">
            View all <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
        {donations.length === 0 ? (
          <EmptyState message="No donations yet" hint="Your donation history will show up here" />
        ) : (
          <div className="space-y-3">
            {donations.map((d) => <DonationHistoryCard key={d._id} donation={d} />)}
          </div>
        )}
      </div>
    </div>
  );
}
