import { forwardRef } from 'react';
import { classNames } from '../../utils/helpers';

const Textarea = forwardRef(function Textarea({ label, error, className, ...rest }, ref) {
  return (
    <label className="block">
      {label && <span className="mb-1.5 block text-sm font-medium text-ink/80">{label}</span>}
      <textarea
        ref={ref}
        rows={4}
        className={classNames(
          'w-full rounded-lg border px-3.5 py-2.5 text-sm outline-none transition-colors',
          'placeholder:text-slate-400 focus:border-brand-500 focus:ring-2 focus:ring-brand-100',
          error ? 'border-red-400' : 'border-slate-200',
          className
        )}
        {...rest}
      />
      {error && <span className="mt-1 block text-xs text-red-600">{error}</span>}
    </label>
  );
});

export default Textarea;
