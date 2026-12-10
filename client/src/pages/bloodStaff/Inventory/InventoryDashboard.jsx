import { useEffect, useState } from 'react';
import { Warehouse, Plus } from 'lucide-react';
import { toast } from 'sonner';
import BloodInventoryTable from '../../../components/blood/BloodInventoryTable.jsx';
import Button from '../../../components/common/Button.jsx';
import Modal from '../../../components/common/Modal.jsx';
import Input from '../../../components/common/Input.jsx';
import Select from '../../../components/common/Select.jsx';
import { bloodService } from '../../../services/bloodService';
import { hospitalService } from '../../../services/hospitalService';
import { BLOOD_GROUPS } from '../../../utils/bloodGroups';
import { useForm } from 'react-hook-form';

export default function InventoryDashboard() {
  const [inventory, setInventory] = useState([]);
  const [hospitals, setHospitals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);

  function load() {
    setLoading(true);
    bloodService.availability({}).then(setInventory).finally(() => setLoading(false));
  }

  useEffect(() => {
    load();
    hospitalService.list({ limit: 50 }).then((res) => setHospitals(res.data || []));
  }, []);

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="flex items-center gap-2 font-display text-2xl font-bold text-ink">
          <Warehouse className="h-6 w-6 text-brand-500" /> Blood Inventory
        </h1>
        <Button onClick={() => setModalOpen(true)}><Plus className="h-4 w-4" /> Add Blood Unit</Button>
      </div>

      <BloodInventoryTable inventory={inventory} isLoading={loading} />

      <AddUnitModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        hospitals={hospitals}
        onAdded={() => { setModalOpen(false); load(); toast.success('Blood unit added to inventory'); }}
      />
    </div>
  );
}

function AddUnitModal({ open, onClose, hospitals, onAdded }) {
  const { register, handleSubmit, reset, formState: { isSubmitting } } = useForm();

  async function onSubmit(values) {
    try {
      await bloodService.units.add(values);
      reset();
      onAdded();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not add blood unit. Note: this requires a valid donation ID.');
    }
  }

  return (
    <Modal open={open} onClose={onClose} title="Add Blood Unit">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <Select label="Hospital" placeholder="Select hospital" options={hospitals.map((h) => ({ value: h._id, label: h.name }))} {...register('hospital', { required: true })} />
        <Select label="Blood Group" options={BLOOD_GROUPS} {...register('bloodGroup', { required: true })} />
        <Input label="Collection Date" type="date" {...register('collectionDate', { required: true })} />
        <Input label="Expiry Date" type="date" {...register('expiryDate', { required: true })} />
        <Input label="Donation ID" placeholder="Linked donation _id" {...register('donation', { required: true })} />
        <Input label="Donor User ID" placeholder="Linked donor _id" {...register('donor', { required: true })} />
        <p className="text-xs text-slate-400">Blood units are normally created automatically when a donation is approved. Use this form only for manual corrections.</p>
        <Button type="submit" className="w-full" isLoading={isSubmitting}>Add Unit</Button>
      </form>
    </Modal>
  );
}
