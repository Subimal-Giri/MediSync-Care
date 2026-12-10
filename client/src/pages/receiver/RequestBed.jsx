import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import BedRequestForm from '../../components/beds/BedRequestForm.jsx';
import Loader from '../../components/common/Loader.jsx';
import Breadcrumbs from '../../components/layout/Breadcrumbs.jsx';
import { hospitalService } from '../../services/hospitalService';
import { bedService } from '../../services/bedService';

export default function RequestBed() {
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
      await bedService.requests.create(values);
      toast.success('Bed request submitted!');
      navigate('/dashboard');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not submit bed request');
    } finally {
      setSubmitting(false);
    }
  }

  if (loading) return <Loader label="Loading hospitals…" />;

  return (
    <div className="mx-auto max-w-2xl">
      <Breadcrumbs items={[{ label: 'Overview', to: '/dashboard' }, { label: 'Request a Bed' }]} />
      <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-card">
        <h1 className="font-display text-xl font-bold text-ink">Request a Hospital Bed</h1>
        <p className="mt-1 text-sm text-slate-500">Hospital staff will review and confirm bed allocation.</p>
        <div className="mt-6">
          <BedRequestForm hospitals={hospitals} onSubmit={handleSubmit} isLoading={submitting} />
        </div>
      </div>
    </div>
  );
}
