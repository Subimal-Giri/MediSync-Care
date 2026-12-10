import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { LocateFixed } from 'lucide-react';
import Select from '../../components/common/Select.jsx';
import Button from '../../components/common/Button.jsx';
import HospitalCard from '../../components/hospitals/HospitalCard.jsx';
import BloodRequestForm from '../../components/receivers/BloodRequestForm.jsx';
import Modal from '../../components/common/Modal.jsx';
import Loader from '../../components/common/Loader.jsx';
import EmptyState from '../../components/common/EmptyState.jsx';
import Breadcrumbs from '../../components/layout/Breadcrumbs.jsx';
import { hospitalService } from '../../services/hospitalService';
import { bloodService } from '../../services/bloodService';
import { BLOOD_GROUPS } from '../../utils/bloodGroups';

export default function FindBlood() {
  const [coords, setCoords] = useState(null);
  const [bloodGroup, setBloodGroup] = useState('O+');
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [locating, setLocating] = useState(false);
  const [selectedHospital, setSelectedHospital] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();

  function detectLocation() {
    if (!navigator.geolocation) { toast.error('Geolocation not supported on this device'); return; }
    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => { setCoords({ lat: pos.coords.latitude, lng: pos.coords.longitude }); setLocating(false); },
      () => { setLocating(false); toast.error('Could not access your location'); }
    );
  }

  useEffect(() => { detectLocation(); }, []);

  async function handleSearch() {
    if (!coords) return toast.error('Please share your location first');
    setLoading(true);
    try {
      const res = await hospitalService.nearby({ lng: coords.lng, lat: coords.lat, bloodGroup });
      setResults(res);
    } finally {
      setLoading(false);
    }
  }

  async function handleRequestSubmit(values) {
    setSubmitting(true);
    try {
      await bloodService.requests.create({ ...values, bloodGroup });
      toast.success('Blood request submitted!');
      setSelectedHospital(null);
      navigate('/dashboard');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not submit request');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div>
      <Breadcrumbs items={[{ label: 'Overview', to: '/dashboard' }, { label: 'Find & Request Blood' }]} />
      <h1 className="mb-6 font-display text-2xl font-bold text-ink">Find & Request Blood</h1>

      <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-card">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <Select label="Blood Group Needed" options={BLOOD_GROUPS} value={bloodGroup} onChange={(e) => setBloodGroup(e.target.value)} />
          <div className="flex flex-col justify-end">
            <Button variant="secondary" onClick={detectLocation} isLoading={locating} className="w-full">
              <LocateFixed className="h-4 w-4" /> {coords ? 'Location shared' : 'Share location'}
            </Button>
          </div>
          <div className="flex flex-col justify-end">
            <Button onClick={handleSearch} isLoading={loading} className="w-full">Search Hospitals</Button>
          </div>
        </div>
      </div>

      <div className="mt-8">
        {loading && <Loader label="Ranking hospitals near you…" />}
        {!loading && results && results.length === 0 && <EmptyState message="No hospitals found with that blood group nearby" />}
        {!loading && results && results.length > 0 && (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {results.map((r) => <HospitalCard key={r.hospital.id} result={r} onSelect={setSelectedHospital} />)}
          </div>
        )}
      </div>

      <Modal open={!!selectedHospital} onClose={() => setSelectedHospital(null)} title={`Request blood from ${selectedHospital?.name || ''}`}>
        <BloodRequestForm
          hospitals={selectedHospital ? [{ _id: selectedHospital.id, name: selectedHospital.name }] : []}
          defaultHospitalId={selectedHospital?.id}
          onSubmit={handleRequestSubmit}
          isLoading={submitting}
        />
      </Modal>
    </div>
  );
}
