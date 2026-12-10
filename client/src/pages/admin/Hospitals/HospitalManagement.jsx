import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { Building2, Plus, MapPin, CheckCircle2 } from 'lucide-react';
import DataTable from '../../../components/common/DataTable.jsx';
import Badge from '../../../components/common/Badge.jsx';
import Button from '../../../components/common/Button.jsx';
import Modal from '../../../components/common/Modal.jsx';
import Input from '../../../components/common/Input.jsx';
import { hospitalService } from '../../../services/hospitalService';

export default function HospitalManagement() {
  const [hospitals, setHospitals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);

  function load() {
    setLoading(true);
    hospitalService.list({ limit: 100 }).then((res) => setHospitals(res.data || [])).finally(() => setLoading(false));
  }
  useEffect(load, []);

  const columns = [
    { key: 'name', header: 'Hospital' },
    { key: 'city', header: 'City' },
    { key: 'address', header: 'Address' },
    { key: 'verified', header: 'Status', render: (r) => (
      <Badge className={r.verified ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'}>
        {r.verified ? 'Verified' : 'Pending'}
      </Badge>
    )},
  ];

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="flex items-center gap-2 font-display text-2xl font-bold text-ink">
          <Building2 className="h-6 w-6 text-brand-500" /> Hospitals
        </h1>
        <Button onClick={() => setModalOpen(true)}><Plus className="h-4 w-4" /> Add Hospital</Button>
      </div>

      <DataTable columns={columns} rows={hospitals} isLoading={loading} emptyMessage="No hospitals yet" />

      <AddHospitalModal open={modalOpen} onClose={() => setModalOpen(false)} onAdded={() => { setModalOpen(false); load(); toast.success('Hospital added'); }} />
    </div>
  );
}

function AddHospitalModal({ open, onClose, onAdded }) {
  const { register, handleSubmit, reset, formState: { isSubmitting } } = useForm();

  async function onSubmit(values) {
    try {
      await hospitalService.create({
        ...values,
        longitude: Number(values.longitude),
        latitude: Number(values.latitude),
      });
      reset();
      onAdded();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not add hospital');
    }
  }

  return (
    <Modal open={open} onClose={onClose} title="Add Hospital">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <Input label="Hospital Name" {...register('name', { required: true })} />
        <Input label="Address" {...register('address', { required: true })} />
        <Input label="City" {...register('city', { required: true })} />
        <div className="grid grid-cols-2 gap-4">
          <Input label="Longitude" type="number" step="any" {...register('longitude', { required: true })} />
          <Input label="Latitude" type="number" step="any" {...register('latitude', { required: true })} />
        </div>
        <p className="flex items-center gap-1.5 text-xs text-slate-400"><MapPin className="h-3.5 w-3.5" /> Tip: right-click a location on Google Maps to copy coordinates.</p>
        <Button type="submit" className="w-full" isLoading={isSubmitting}><CheckCircle2 className="h-4 w-4" /> Add Hospital</Button>
      </form>
    </Modal>
  );
}
