import { useForm } from 'react-hook-form';
import Select from '../common/Select.jsx';
import Input from '../common/Input.jsx';
import Button from '../common/Button.jsx';
import { BLOOD_GROUPS } from '../../utils/bloodGroups';

export default function DonationForm({ hospitals = [], onSubmit, isLoading }) {
  const { register, handleSubmit, formState: { errors } } = useForm({
    defaultValues: { donationType: 'WHOLE_BLOOD' },
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <Select label="Hospital / Blood Bank" placeholder="Select a location" options={hospitals.map((h) => ({ value: h._id, label: h.name }))} error={errors.hospital?.message} {...register('hospital', { required: 'Hospital is required' })} />
      <Select label="Blood Group" options={BLOOD_GROUPS} error={errors.bloodGroup?.message} {...register('bloodGroup', { required: 'Blood group is required' })} />
      <Input label="Preferred Donation Date" type="date" error={errors.donationDate?.message} {...register('donationDate', { required: 'Required' })} />
      <Select label="Donation Type" options={['WHOLE_BLOOD', 'PLASMA', 'PLATELETS']} {...register('donationType')} />

      <div className="rounded-xl border border-slate-100 bg-slate-50 p-4">
        <p className="mb-3 text-sm font-semibold text-ink">Preliminary Screening</p>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {[
            ['screeningAnswers.recentFever', 'Recent fever (past 2 weeks)'],
            ['screeningAnswers.recentSurgery', 'Recent surgery (past 6 months)'],
            ['screeningAnswers.takingMedication', 'Currently taking medication'],
            ['screeningAnswers.recentTattooOrPiercing', 'Recent tattoo/piercing (past 6 months)'],
            ['screeningAnswers.chronicCondition', 'Any chronic medical condition'],
          ].map(([name, label]) => (
            <label key={name} className="flex items-center gap-2 text-sm text-ink/80">
              <input type="checkbox" className="h-4 w-4 rounded border-slate-300 text-brand-600 focus:ring-brand-500" {...register(name)} />
              {label}
            </label>
          ))}
        </div>
        <div className="mt-3 grid grid-cols-2 gap-3">
          <Input label="Weight (kg)" type="number" step="0.1" {...register('screeningAnswers.weightKg', { valueAsNumber: true })} />
          <Input label="Hemoglobin (g/dL)" type="number" step="0.1" {...register('screeningAnswers.hemoglobinLevel', { valueAsNumber: true })} />
        </div>
        <p className="mt-3 text-xs text-slate-500">
          This screening is preliminary only. Final eligibility is always confirmed by blood bank medical staff before donation.
        </p>
      </div>

      <label className="flex items-start gap-2 text-sm text-ink/80">
        <input type="checkbox" className="mt-0.5 h-4 w-4 rounded border-slate-300 text-brand-600 focus:ring-brand-500" {...register('declarationConfirmed', { required: true })} />
        I confirm the information provided above is accurate to the best of my knowledge.
      </label>

      <Button type="submit" className="w-full" isLoading={isLoading}>Submit Donation Request</Button>
    </form>
  );
}
