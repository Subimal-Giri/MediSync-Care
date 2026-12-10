import { Inbox } from 'lucide-react';

export default function EmptyState({ message = 'Nothing here yet', hint }) {
  return (
    <div className="flex flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-slate-200 py-12 text-center">
      <Inbox className="h-8 w-8 text-slate-300" />
      <p className="font-medium text-slate-500">{message}</p>
      {hint && <p className="text-sm text-slate-400">{hint}</p>}
    </div>
  );
}
