import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { User, Droplet, HeartPulse } from 'lucide-react';
import Input from '../components/common/Input.jsx';
import Select from '../components/common/Select.jsx';
import Button from '../components/common/Button.jsx';
import Breadcrumbs from '../components/layout/Breadcrumbs.jsx';
import { userService } from '../services/userService';
import { donorService } from '../services/donorService';
import { receiverService } from '../services/receiverService';
import { useAuth } from '../hooks/useAuth';
import { BLOOD_GROUPS } from '../utils/bloodGroups';

export default function Profile() {
  const { user, setSession, accessToken } = useAuth();
  const isDonor = user?.userType === 'DONOR' || user?.userType === 'BOTH';
  const isReceiver = user?.userType === 'RECEIVER' || user?.userType === 'BOTH';

  return (
    <div className="mx-auto max-w-3xl">
      <Breadcrumbs items={[{ label: 'Overview', to: '/dashboard' }, { label: 'Profile' }]} />
      <h1 className="mb-6 flex items-center gap-2 font-display text-2xl font-bold text-ink">
        <User className="h-6 w-6 text-brand-500" /> My Profile
      </h1>

      <AccountSection user={user} onSaved={(u) => setSession({ user: u, accessToken })} />
      {isDonor && <DonorSection />}
      {isReceiver && <ReceiverSection />}
    </div>
  );
}

function AccountSection({ user, onSaved }) {
  const { register, handleSubmit, formState: { isSubmitting } } = useForm({
    defaultValues: { name: user?.name, phone: user?.phone, address: user?.address },
  });

  async function onSubmit(values) {
    try {
      const updated = await userService.updateMe(values);
      onSaved(updated);
      toast.success('Profile updated');
    } catch {
      toast.error('Could not update profile');
    }
  }

  return (
    <section className="mb-6 rounded-2xl border border-slate-100 bg-white p-6 shadow-card">
      <h2 className="font-display text-lg font-semibold text-ink">Account Details</h2>
      <form onSubmit={handleSubmit(onSubmit)} className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Input label="Full Name" {...register('name')} />
        <Input label="Phone" {...register('phone')} />
        <div className="sm:col-span-2"><Input label="Address" {...register('address')} /></div>
        <div className="sm:col-span-2"><Button type="submit" isLoading={isSubmitting}>Save Account Details</Button></div>
      </form>
    </section>
  );
}

function DonorSection() {
  const { register, handleSubmit, reset, formState: { isSubmitting } } = useForm();

  useEffect(() => {
    donorService.getProfile().then((p) => p && reset({
      bloodGroup: p.bloodGroup,
      dateOfBirth: p.dateOfBirth?.slice(0, 10),
      gender: p.gender,
      weight: p.weight,
      address: p.address,
    })).catch(() => {});
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function onSubmit(values) {
    try {
      await donorService.upsertProfile({ ...values, weight: values.weight ? Number(values.weight) : undefined });
      toast.success('Donor profile saved');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not save donor profile');
    }
  }

  return (
    <section className="mb-6 rounded-2xl border border-slate-100 bg-white p-6 shadow-card">
      <h2 className="flex items-center gap-2 font-display text-lg font-semibold text-ink"><Droplet className="h-4 w-4 text-brand-500" /> Donor Profile</h2>
      <form onSubmit={handleSubmit(onSubmit)} className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Select label="Blood Group" options={BLOOD_GROUPS} {...register('bloodGroup', { required: true })} />
        <Input label="Date of Birth" type="date" {...register('dateOfBirth', { required: true })} />
        <Select label="Gender" options={['MALE', 'FEMALE', 'OTHER']} {...register('gender', { required: true })} />
        <Input label="Weight (kg)" type="number" step="0.1" {...register('weight')} />
        <div className="sm:col-span-2"><Input label="Address" {...register('address')} /></div>
        <div className="sm:col-span-2"><Button type="submit" isLoading={isSubmitting}>Save Donor Profile</Button></div>
      </form>
    </section>
  );
}

function ReceiverSection() {
  const { register, handleSubmit, reset, formState: { isSubmitting } } = useForm();

  useEffect(() => {
    receiverService.getProfile().then((p) => p && reset({
      bloodGroup: p.bloodGroup,
      address: p.address,
      emergencyContactName: p.emergencyContact?.name,
      emergencyContactPhone: p.emergencyContact?.phone,
    })).catch(() => {});
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function onSubmit(values) {
    try {
      await receiverService.upsertProfile({
        bloodGroup: values.bloodGroup || undefined,
        address: values.address,
        emergencyContact: { name: values.emergencyContactName, phone: values.emergencyContactPhone },
      });
      toast.success('Receiver profile saved');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not save receiver profile');
    }
  }

  return (
    <section className="rounded-2xl border border-slate-100 bg-white p-6 shadow-card">
      <h2 className="flex items-center gap-2 font-display text-lg font-semibold text-ink"><HeartPulse className="h-4 w-4 text-brand-500" /> Receiver Profile</h2>
      <form onSubmit={handleSubmit(onSubmit)} className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Select label="Blood Group (if known)" options={BLOOD_GROUPS} placeholder="Select" {...register('bloodGroup')} />
        <Input label="Address" {...register('address')} />
        <Input label="Emergency Contact Name" {...register('emergencyContactName')} />
        <Input label="Emergency Contact Phone" {...register('emergencyContactPhone')} />
        <div className="sm:col-span-2"><Button type="submit" isLoading={isSubmitting}>Save Receiver Profile</Button></div>
      </form>
    </section>
  );
}
