import { useState } from 'react';
import { useNavigate, useSearchParams, Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import Input from '../../components/common/Input.jsx';
import Button from '../../components/common/Button.jsx';
import { authService } from '../../services/authService';

export default function ResetPassword() {
  const [params] = useSearchParams();
  const token = params.get('token');
  const navigate = useNavigate();
  const { register, handleSubmit, watch, formState: { errors, isSubmitting } } = useForm();
  const password = watch('password');

  async function onSubmit({ password: p }) {
    try {
      await authService.resetPassword({ token, password: p });
      toast.success('Password reset successfully. Please log in.');
      navigate('/login');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Reset link is invalid or expired.');
    }
  }

  if (!token) {
    return (
      <div className="text-center">
        <h1 className="font-display text-2xl font-bold text-ink">Invalid link</h1>
        <p className="mt-2 text-sm text-slate-500">This password reset link is missing or invalid.</p>
        <Link to="/forgot-password" className="mt-6 inline-block text-sm font-semibold text-brand-600 hover:underline">Request a new link</Link>
      </div>
    );
  }

  return (
    <div>
      <h1 className="font-display text-2xl font-bold text-ink">Set a new password</h1>
      <form onSubmit={handleSubmit(onSubmit)} className="mt-8 space-y-4">
        <Input label="New Password" type="password" placeholder="At least 8 characters" error={errors.password?.message} {...register('password', { required: true, minLength: 8 })} />
        <Input label="Confirm New Password" type="password" error={errors.confirmPassword?.message} {...register('confirmPassword', { validate: (v) => v === password || 'Passwords do not match' })} />
        <Button type="submit" className="w-full" isLoading={isSubmitting}>Reset Password</Button>
      </form>
    </div>
  );
}
