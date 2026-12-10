import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Eye, EyeOff } from 'lucide-react';
import { toast } from 'sonner';
import Input from '../../components/common/Input.jsx';
import Button from '../../components/common/Button.jsx';
import { loginSchema } from '../../utils/validators';
import { authService } from '../../services/authService';
import { useAuth } from '../../hooks/useAuth';

export default function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const { setSession } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(loginSchema),
  });

  async function onSubmit(values) {
    try {
      const { user, accessToken } = await authService.login(values);
      setSession({ user, accessToken });
      toast.success(`Welcome back, ${user.name.split(' ')[0]}!`);
      const dest = location.state?.from?.pathname || defaultRouteFor(user);
      navigate(dest, { replace: true });
    } catch (err) {
      toast.error(err.response?.data?.message || 'Invalid email or password');
    }
  }

  return (
    <div>
      <h1 className="font-display text-2xl font-bold text-ink">Welcome back</h1>
      <p className="mt-1 text-sm text-slate-500">Log in to your MediSync Care account</p>

      <form onSubmit={handleSubmit(onSubmit)} className="mt-8 space-y-4">
        <Input label="Email" type="email" placeholder="you@example.com" error={errors.email?.message} {...register('email')} />
        <div className="relative">
          <Input label="Password" type={showPassword ? 'text' : 'password'} placeholder="••••••••" error={errors.password?.message} {...register('password')} />
          <button type="button" onClick={() => setShowPassword((v) => !v)} className="absolute right-3 top-9 text-slate-400 hover:text-slate-600">
            {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </button>
        </div>
        <div className="flex justify-end">
          <Link to="/forgot-password" className="text-sm font-medium text-brand-600 hover:underline">Forgot password?</Link>
        </div>
        <Button type="submit" className="w-full" isLoading={isSubmitting}>Log In</Button>
      </form>

      <p className="mt-6 text-center text-sm text-slate-500">
        Don't have an account? <Link to="/register" className="font-semibold text-brand-600 hover:underline">Sign up</Link>
      </p>
    </div>
  );
}

function defaultRouteFor(user) {
  if (user.role === 'ADMIN') return '/admin/dashboard';
  if (user.role === 'BLOOD_STAFF') return '/blood-staff/dashboard';
  if (user.role === 'HOSPITAL_STAFF') return '/hospital-staff/dashboard';
  return '/dashboard';
}
