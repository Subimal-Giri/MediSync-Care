import { useState } from 'react';
import { AlertTriangle, LocateFixed, PhoneCall } from 'lucide-react';
import Select from '../../components/common/Select.jsx';
import Button from '../../components/common/Button.jsx';
import HospitalCard from '../../components/hospitals/HospitalCard.jsx';
import HospitalMap from '../../components/hospitals/HospitalMap.jsx';
import EmptyState from '../../components/common/EmptyState.jsx';
import Loader from '../../components/common/Loader.jsx';
import { hospitalService } from '../../services/hospitalService';
import { BLOOD_GROUPS } from '../../utils/bloodGroups';
import { toast } from 'sonner';

const REQUIREMENT_TYPES = [
  { value: 'ICU_BED', label: 'ICU Bed' },
  { value: 'EMERGENCY_BED', label: 'Emergency / General Bed' },
  { value: 'BLOOD', label: 'Blood Unit' },
  { value: 'BED_AND_BLOOD', label: 'Bed + Blood' },
];

export default function Emergency() {
  const [coords, setCoords] = useState(null);
  const [requirementType, setRequirementType] = useState('ICU_BED');
  const [bloodGroup, setBloodGroup] = useState('O+');
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [locating, setLocating] = useState(false);

  function detectLocation() {
    if (!navigator.geolocation) {
      toast.error('Geolocation is not supported on this device. Enter your city manually instead.');
      return;
    }
    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setCoords({ lat: pos.coords.latitude, lng: pos.coords.longitude });
        setLocating(false);
        toast.success('Location detected');
      },
      () => {
        setLocating(false);
        toast.error('Could not access your location. Please allow location access and try again.');
      }
    );
  }

  async function handleSearch() {
    if (!coords) {
      toast.error('Please share your location first');
      return;
    }
    setLoading(true);
    try {
      const wantsBlood = requirementType === 'BLOOD' || requirementType === 'BED_AND_BLOOD';
      const res = await hospitalService.emergencySearch({
        lng: coords.lng,
        lat: coords.lat,
        requirementType,
        bloodGroup: wantsBlood ? bloodGroup : undefined,
      });
      setResults(res);
      if (res.length === 0) toast.info('No matching hospitals found within 50km. Try a different requirement.');
    } catch {
      toast.error('Something went wrong while searching. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="rounded-2xl border border-red-100 bg-red-50 p-4 text-sm text-red-700">
        <div className="flex items-center gap-2 font-semibold"><AlertTriangle className="h-4 w-4" /> In a life-threatening emergency, call your local emergency number immediately.</div>
        <p className="mt-1 text-red-600/90">This tool helps you find hospitals with available resources — it does not dispatch emergency services.</p>
      </div>

      <div className="mt-8 text-center">
        <h1 className="font-display text-3xl font-bold text-ink">Emergency Hospital Search</h1>
        <p className="mt-2 text-slate-600">No account needed. Find nearby hospitals ranked by availability, instantly.</p>
      </div>

      <div className="mt-8 rounded-2xl border border-slate-100 bg-white p-6 shadow-card">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <Select label="What do you need?" options={REQUIREMENT_TYPES} value={requirementType} onChange={(e) => setRequirementType(e.target.value)} />
          {(requirementType === 'BLOOD' || requirementType === 'BED_AND_BLOOD') && (
            <Select label="Blood Group" options={BLOOD_GROUPS} value={bloodGroup} onChange={(e) => setBloodGroup(e.target.value)} />
          )}
          <div className="flex flex-col justify-end">
            <Button variant="secondary" onClick={detectLocation} isLoading={locating} className="w-full">
              <LocateFixed className="h-4 w-4" /> {coords ? 'Location shared' : 'Share my location'}
            </Button>
          </div>
        </div>
        <Button onClick={handleSearch} isLoading={loading} className="mt-4 w-full sm:w-auto">
          <PhoneCall className="h-4 w-4" /> Search Nearby Hospitals
        </Button>
      </div>

      {coords && results && results.length > 0 && (
        <div className="mt-8">
          <HospitalMap center={[coords.lat, coords.lng]} hospitals={results} />
        </div>
      )}

      <div className="mt-8">
        {loading && <Loader label="Ranking nearby hospitals…" />}
        {!loading && results && results.length === 0 && <EmptyState message="No hospitals found nearby" hint="Try widening your requirement or check back shortly" />}
        {!loading && results && results.length > 0 && (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {results.map((r) => <HospitalCard key={r.hospital.id} result={r} />)}
          </div>
        )}
      </div>
    </div>
  );
}
