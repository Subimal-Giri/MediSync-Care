import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import Input from '../../components/common/Input.jsx';
import Button from '../../components/common/Button.jsx';
import { authService } from '../../services/authService';

export default function ForgotPassword() {
  const [sent, setSent] = useState(false);
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm();

  async function onSubmit({ email }) {
    try {
      await authService.forgotPassword(email);
      setSent(true);
    } catch {
      toast.error('Something went wrong. Please try again.');
    }
  }

  if (sent) {
    return (
      <div className="text-center">
        <h1 className="font-display text-2xl font-bold text-ink">Check your email</h1>
        <p className="mt-2 text-sm text-slate-500">If that email is registered, we've sent a password reset link to it.</p>
        <Link to="/login" className="mt-6 inline-block text-sm font-semibold text-brand-600 hover:underline">Back to login</Link>
      </div>
    );
  }

  return (
    <div>
      <h1 className="font-display text-2xl font-bold text-ink">Reset your password</h1>
      <p className="mt-1 text-sm text-slate-500">Enter your email and we'll send you a reset link</p>
      <form onSubmit={handleSubmit(onSubmit)} className="mt-8 space-y-4">
        <Input label="Email" type="email" placeholder="you@example.com" error={errors.email?.message} {...register('email', { required: 'Email is required' })} />
        <Button type="submit" className="w-full" isLoading={isSubmitting}>Send Reset Link</Button>
      </form>
      <p className="mt-6 text-center text-sm text-slate-500">
        Remembered your password? <Link to="/login" className="font-semibold text-brand-600 hover:underline">Log in</Link>
      </p>
    </div>
  );
}
