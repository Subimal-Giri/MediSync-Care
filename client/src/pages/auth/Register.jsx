import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Eye, EyeOff } from 'lucide-react';
import { toast } from 'sonner';
import Input from '../../components/common/Input.jsx';
import Select from '../../components/common/Select.jsx';
import Button from '../../components/common/Button.jsx';
import { registerSchema } from '../../utils/validators';
import { authService } from '../../services/authService';
import { useAuth } from '../../hooks/useAuth';

const USER_TYPE_OPTIONS = [
  { value: 'DONOR', label: 'I want to donate blood' },
  { value: 'RECEIVER', label: 'I need to request blood/beds' },
  { value: 'BOTH', label: 'Both' },
];

export default function Register() {
  const [showPassword, setShowPassword] = useState(false);
  const { setSession } = useAuth();
  const navigate = useNavigate();

  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(registerSchema),
    defaultValues: { userType: 'BOTH' },
  });

  async function onSubmit(values) {
    try {
      const { confirmPassword, ...payload } = values;
      const { user, accessToken } = await authService.register(payload);
      setSession({ user, accessToken });
      toast.success('Account created! Welcome to MediSync Care.');
      navigate('/dashboard', { replace: true });
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not create account. Please try again.');
    }
  }

  return (
    <div>
      <h1 className="font-display text-2xl font-bold text-ink">Create your account</h1>
      <p className="mt-1 text-sm text-slate-500">Join the MediSync Care network in under two minutes</p>

      <form onSubmit={handleSubmit(onSubmit)} className="mt-8 space-y-4">
        <Input label="Full Name" placeholder="Jane Doe" error={errors.name?.message} {...register('name')} />
        <Input label="Email" type="email" placeholder="you@example.com" error={errors.email?.message} {...register('email')} />
        <Input label="Phone Number" placeholder="+91 98765 43210" error={errors.phone?.message} {...register('phone')} />
        <Select label="I'm signing up to…" options={USER_TYPE_OPTIONS} error={errors.userType?.message} {...register('userType')} />
        <div className="relative">
          <Input label="Password" type={showPassword ? 'text' : 'password'} placeholder="At least 8 characters" error={errors.password?.message} {...register('password')} />
          <button type="button" onClick={() => setShowPassword((v) => !v)} className="absolute right-3 top-9 text-slate-400 hover:text-slate-600">
            {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </button>
        </div>
        <Input label="Confirm Password" type={showPassword ? 'text' : 'password'} placeholder="Re-enter your password" error={errors.confirmPassword?.message} {...register('confirmPassword')} />
        <Button type="submit" className="w-full" isLoading={isSubmitting}>Create Account</Button>
      </form>

      <p className="mt-6 text-center text-sm text-slate-500">
        Already have an account? <Link to="/login" className="font-semibold text-brand-600 hover:underline">Log in</Link>
      </p>
    </div>
  );
}
