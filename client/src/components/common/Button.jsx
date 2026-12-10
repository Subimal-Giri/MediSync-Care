import { classNames } from '../../utils/helpers';

const VARIANTS = {
  primary: 'bg-brand-500 text-white hover:bg-brand-600 focus-visible:outline-brand-600',
  secondary: 'bg-white text-ink border border-slate-200 hover:bg-slate-50 focus-visible:outline-slate-400',
  ghost: 'bg-transparent text-ink hover:bg-slate-100 focus-visible:outline-slate-400',
  danger: 'bg-red-600 text-white hover:bg-red-700 focus-visible:outline-red-700',
  outline: 'bg-transparent border border-brand-500 text-brand-600 hover:bg-brand-50 focus-visible:outline-brand-500',
};

const SIZES = {
  sm: 'px-3 py-1.5 text-sm',
  md: 'px-4 py-2.5 text-sm',
  lg: 'px-6 py-3 text-base',
};

export default function Button({
  children, variant = 'primary', size = 'md', className, isLoading, disabled, type = 'button', ...rest
}) {
  return (
    <button
      type={type}
      disabled={disabled || isLoading}
      className={classNames(
        'inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-colors',
        'disabled:opacity-50 disabled:cursor-not-allowed focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2',
        VARIANTS[variant], SIZES[size], className
      )}
      {...rest}
    >
      {isLoading && <Spinner size="sm" />}
      {children}
    </button>
  );
}

export function Spinner({ size = 'md' }) {
  const dims = size === 'sm' ? 'h-4 w-4' : 'h-6 w-6';
  return (
    <svg className={classNames('animate-spin', dims)} viewBox="0 0 24 24" fill="none">
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
    </svg>
  );
}
