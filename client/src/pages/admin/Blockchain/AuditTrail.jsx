import { useEffect, useState } from 'react';
import { ShieldCheck } from 'lucide-react';
import TransactionCard from '../../../components/blockchain/TransactionCard.jsx';
import ChainVerificationBadge from '../../../components/blockchain/ChainVerificationBadge.jsx';
import Loader from '../../../components/common/Loader.jsx';
import EmptyState from '../../../components/common/EmptyState.jsx';
import Pagination from '../../../components/common/Pagination.jsx';
import Button from '../../../components/common/Button.jsx';
import { blockchainService } from '../../../services/blockchainService';

export default function AuditTrail() {
  const [data, setData] = useState({ data: [], pagination: { page: 1, totalPages: 1 } });
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [verifyResult, setVerifyResult] = useState(null);
  const [verifying, setVerifying] = useState(false);

  useEffect(() => {
    setLoading(true);
    blockchainService.list({ page, limit: 12 }).then(setData).finally(() => setLoading(false));
  }, [page]);

  async function verifyChain() {
    if (data.data.length === 0) return;
    setVerifying(true);
    try {
      const result = await blockchainService.verify(data.data[0]._id);
      setVerifyResult(result.chainIntegrity);
    } finally {
      setVerifying(false);
    }
  }

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <h1 className="flex items-center gap-2 font-display text-2xl font-bold text-ink">
          <ShieldCheck className="h-6 w-6 text-brand-500" /> Blockchain Audit Trail
        </h1>
        <div className="flex items-center gap-3">
          {verifyResult && <ChainVerificationBadge result={verifyResult} />}
          <Button size="sm" variant="secondary" onClick={verifyChain} isLoading={verifying}>Verify Chain Integrity</Button>
        </div>
      </div>

      <p className="mb-6 max-w-2xl text-sm text-slate-500">
        Every donation, allocation, and fulfillment event is recorded as a link in a SHA-256 hash chain.
        Verifying re-computes every block's hash to confirm no past record has been tampered with.
      </p>

      {loading ? <Loader /> : data.data.length === 0 ? <EmptyState message="No blockchain events recorded yet" /> : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {data.data.map((tx) => <TransactionCard key={tx._id} tx={tx} />)}
        </div>
      )}
      <div className="mt-4"><Pagination page={data.pagination.page} totalPages={data.pagination.totalPages} onPageChange={setPage} /></div>
    </div>
  );
}
