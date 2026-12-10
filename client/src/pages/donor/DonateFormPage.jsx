import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import DonationForm from '../../components/blood/DonationForm.jsx';
import Loader from '../../components/common/Loader.jsx';
import Breadcrumbs from '../../components/layout/Breadcrumbs.jsx';
import { hospitalService } from '../../services/hospitalService';
import { donorService } from '../../services/donorService';

export default function DonateFormPage() {
  const [hospitals, setHospitals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    hospitalService.list({ limit: 50 }).then((res) => setHospitals(res.data || [])).finally(() => setLoading(false));
  }, []);

  async function handleSubmit(values) {
    setSubmitting(true);
    try {
      await donorService.donations.create(values);
      toast.success('Donation request submitted! Blood bank staff will review it shortly.');
      navigate('/donor/history');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not submit donation request.');
    } finally {
      setSubmitting(false);
    }
  }

  if (loading) return <Loader label="Loading hospitals…" />;

  return (
    <div className="mx-auto max-w-2xl">
      <Breadcrumbs items={[{ label: 'Overview', to: '/dashboard' }, { label: 'Donate Blood' }]} />
      <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-card">
        <h1 className="font-display text-xl font-bold text-ink">Submit a Donation Request</h1>
        <p className="mt-1 text-sm text-slate-500">Blood bank staff will verify your eligibility before the donation is confirmed.</p>
        <div className="mt-6">
          <DonationForm hospitals={hospitals} onSubmit={handleSubmit} isLoading={submitting} />
        </div>
      </div>
    </div>
  );
}
