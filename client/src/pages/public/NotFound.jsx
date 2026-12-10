import { Link } from 'react-router-dom';
import { Droplet } from 'lucide-react';
import Button from '../../components/common/Button.jsx';

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-4 text-center">
      <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-50 text-brand-500">
        <Droplet className="h-7 w-7" />
      </span>
      <h1 className="mt-6 font-display text-4xl font-bold text-ink">404</h1>
      <p className="mt-2 text-slate-500">The page you're looking for doesn't exist or has moved.</p>
      <Link to="/" className="mt-6">
        <Button>Back to Home</Button>
      </Link>
    </div>
  );
}
