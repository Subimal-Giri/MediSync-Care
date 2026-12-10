import { ShieldCheck, Link2 } from 'lucide-react';
import { formatDate } from '../../utils/formatters';

export default function TransactionCard({ tx }) {
  return (
    <div className="rounded-xl border border-slate-100 bg-white p-4">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-50 text-brand-600">
            <ShieldCheck className="h-4 w-4" />
          </span>
          <div>
            <p className="text-sm font-semibold text-ink">{tx.eventType.replaceAll('_', ' ')}</p>
            <p className="text-xs text-slate-400">{formatDate(tx.timestamp, 'dd MMM yyyy, HH:mm')}</p>
          </div>
        </div>
        <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-semibold uppercase text-slate-500">{tx.network}</span>
      </div>
      <div className="mt-3 space-y-1.5 rounded-lg bg-slate-50 p-3 font-mono text-[11px] text-slate-500">
        <p className="truncate"><Link2 className="mr-1 inline h-3 w-3" />Block: {tx.blockHash}</p>
        <p className="truncate">Prev: {tx.previousHash}</p>
        <p className="truncate">Data: {tx.dataHash}</p>
      </div>
    </div>
  );
}
