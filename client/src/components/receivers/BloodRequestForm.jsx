import { useForm } from 'react-hook-form';
import Select from '../common/Select.jsx';
import Input from '../common/Input.jsx';
import Textarea from '../common/Textarea.jsx';
import Button from '../common/Button.jsx';
import { BLOOD_GROUPS } from '../../utils/bloodGroups';
import { URGENCY_LEVELS } from '../../utils/requestStatuses';

export default function BloodRequestForm({ hospitals = [], defaultHospitalId, onSubmit, isLoading }) {
  const { register, handleSubmit, formState: { errors } } = useForm({
    defaultValues: { hospital: defaultHospitalId || '', urgency: 'MEDIUM', unitsRequired: 1 },
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <Select label="Hospital / Blood Bank" placeholder="Select a location" options={hospitals.map((h) => ({ value: h._id, label: h.name }))} error={errors.hospital?.message} {...register('hospital', { required: 'Hospital is required' })} />
      <Select label="Blood Group Needed" options={BLOOD_GROUPS} error={errors.bloodGroup?.message} {...register('bloodGroup', { required: 'Blood group is required' })} />
      <Input label="Units Required" type="number" min={1} error={errors.unitsRequired?.message} {...register('unitsRequired', { required: true, valueAsNumber: true, min: 1 })} />
      <Select label="Urgency" options={URGENCY_LEVELS} {...register('urgency')} />
      <Input label="Required By" type="date" error={errors.requiredDate?.message} {...register('requiredDate', { required: 'Required' })} />
      <Input label="Doctor Reference (optional)" placeholder="Dr. name / hospital ref no." {...register('doctorReference')} />
      <Textarea label="Reason" placeholder="Medical reason for this blood request" error={errors.reason?.message} {...register('reason', { required: 'Please provide a reason', minLength: { value: 3, message: 'Too short' } })} />
      <div className="grid grid-cols-2 gap-3">
        <Input label="Emergency Contact Name" {...register('emergencyContact.name')} />
        <Input label="Emergency Contact Phone" {...register('emergencyContact.phone')} />
      </div>
      <Button type="submit" className="w-full" isLoading={isLoading}>Submit Blood Request</Button>
    </form>
  );
}
