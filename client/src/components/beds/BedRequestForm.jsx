import { useForm } from 'react-hook-form';
import Select from '../common/Select.jsx';
import Input from '../common/Input.jsx';
import Textarea from '../common/Textarea.jsx';
import Button from '../common/Button.jsx';
import { BED_TYPES } from '../../utils/bedStatuses';
import { URGENCY_LEVELS } from '../../utils/requestStatuses';

export default function BedRequestForm({ hospitals = [], defaultHospitalId, onSubmit, isLoading }) {
  const { register, handleSubmit, formState: { errors } } = useForm({
    defaultValues: { hospital: defaultHospitalId || '', urgency: 'MEDIUM', isEmergency: false },
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <Select label="Hospital" placeholder="Select a hospital" options={hospitals.map((h) => ({ value: h._id, label: h.name }))} error={errors.hospital?.message} {...register('hospital', { required: 'Hospital is required' })} />
      <Select label="Bed Type" options={BED_TYPES} error={errors.bedType?.message} {...register('bedType', { required: 'Bed type is required' })} />
      <Select label="Urgency" options={URGENCY_LEVELS} {...register('urgency')} />
      <Input label="Required From" type="date" error={errors.requiredFrom?.message} {...register('requiredFrom', { required: 'Required' })} />
      <Textarea label="Reason for admission" placeholder="Briefly describe the medical reason for this bed request" error={errors.reason?.message} {...register('reason', { required: 'Please provide a reason', minLength: { value: 3, message: 'Too short' } })} />
      <label className="flex items-center gap-2 text-sm text-ink/80">
        <input type="checkbox" className="h-4 w-4 rounded border-slate-300 text-brand-600 focus:ring-brand-500" {...register('isEmergency')} />
        This is an emergency admission
      </label>
      <Button type="submit" className="w-full" isLoading={isLoading}>Submit Bed Request</Button>
    </form>
  );
}
