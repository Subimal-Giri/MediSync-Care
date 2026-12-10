import { ShieldCheck, ShieldAlert } from 'lucide-react';

export default function ChainVerificationBadge({ result }) {
  if (!result) return null;
  return result.valid ? (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-green-100 px-3 py-1.5 text-xs font-semibold text-green-700">
      <ShieldCheck className="h-3.5 w-3.5" /> Chain verified · {result.length} events
    </span>
  ) : (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-red-100 px-3 py-1.5 text-xs font-semibold text-red-700">
      <ShieldAlert className="h-3.5 w-3.5" /> Integrity broken at {result.brokenAt}
    </span>
  );
}
