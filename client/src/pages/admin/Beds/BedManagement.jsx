import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { BedDouble, Plus } from 'lucide-react';
import Select from '../../../components/common/Select.jsx';
import Input from '../../../components/common/Input.jsx';
import Button from '../../../components/common/Button.jsx';
import Modal from '../../../components/common/Modal.jsx';
import BedGrid from '../../../components/beds/BedGrid.jsx';
import Loader from '../../../components/common/Loader.jsx';
import { hospitalService } from '../../../services/hospitalService';
import { bedService } from '../../../services/bedService';
import { BED_TYPES } from '../../../utils/bedStatuses';

export default function BedManagement() {
  const [hospitals, setHospitals] = useState([]);
  const [hospitalId, setHospitalId] = useState('');
  const [beds, setBeds] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    hospitalService.list({ limit: 100 }).then((res) => {
      const list = res.data || [];
      setHospitals(list);
      if (list[0]) setHospitalId(list[0]._id);
    });
  }, []);

  function load(id) {
    if (!id) return;
    setLoading(true);
    bedService.listByHospital(id).then(setBeds).finally(() => setLoading(false));
  }
  useEffect(() => load(hospitalId), [hospitalId]);

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <h1 className="flex items-center gap-2 font-display text-2xl font-bold text-ink">
          <BedDouble className="h-6 w-6 text-brand-500" /> Bed Management
        </h1>
        <div className="flex gap-3">
          <Select value={hospitalId} onChange={(e) => setHospitalId(e.target.value)} options={hospitals.map((h) => ({ value: h._id, label: h.name }))} />
          <Button onClick={() => setModalOpen(true)}><Plus className="h-4 w-4" /> Add Bed</Button>
        </div>
      </div>

      {loading ? <Loader /> : <BedGrid beds={beds} />}

      <AddBedModal open={modalOpen} onClose={() => setModalOpen(false)} hospitalId={hospitalId} onAdded={() => { setModalOpen(false); load(hospitalId); toast.success('Bed added'); }} />
    </div>
  );
}

function AddBedModal({ open, onClose, hospitalId, onAdded }) {
  const { register, handleSubmit, reset, formState: { isSubmitting } } = useForm();

  async function onSubmit(values) {
    try {
      await bedService.create({ ...values, hospital: hospitalId });
      reset();
      onAdded();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not add bed');
    }
  }

  return (
    <Modal open={open} onClose={onClose} title="Add Bed">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <Input label="Bed Number" placeholder="ICU-101" {...register('bedNumber', { required: true })} />
        <Select label="Bed Type" options={BED_TYPES} {...register('bedType', { required: true })} />
        <Input label="Ward (optional)" {...register('ward')} />
        <Input label="Floor (optional)" {...register('floor')} />
        <Button type="submit" className="w-full" isLoading={isSubmitting}>Add Bed</Button>
      </form>
    </Modal>
  );
}
