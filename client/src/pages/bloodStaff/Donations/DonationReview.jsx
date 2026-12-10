import { useEffect, useState } from 'react';
import { toast } from 'sonner';
import { CheckCircle2, XCircle, Droplet } from 'lucide-react';
import DataTable from '../../../components/common/DataTable.jsx';
import Badge from '../../../components/common/Badge.jsx';
import Button from '../../../components/common/Button.jsx';
import Modal from '../../../components/common/Modal.jsx';
import Textarea from '../../../components/common/Textarea.jsx';
import Pagination from '../../../components/common/Pagination.jsx';
import { donorService } from '../../../services/donorService';
import { formatDate } from '../../../utils/formatters';

export default function DonationReview() {
  const [data, setData] = useState({ data: [], pagination: { page: 1, totalPages: 1 } });
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [reviewing, setReviewing] = useState(null); // { donation, action }
  const [notes, setNotes] = useState('');
  const [saving, setSaving] = useState(false);

  function load() {
    setLoading(true);
    donorService.donations.pending({ page, limit: 10 }).then(setData).finally(() => setLoading(false));
  }
  useEffect(load, [page]);

  async function submitReview() {
    setSaving(true);
    try {
      if (reviewing.action === 'approve') {
        await donorService.donations.approve(reviewing.donation._id, { staffNotes: notes });
        toast.success('Donation approved — blood unit added to inventory');
      } else {
        await donorService.donations.reject(reviewing.donation._id, { staffNotes: notes });
        toast.success('Donation rejected');
      }
      setReviewing(null);
      setNotes('');
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not submit review');
    } finally {
      setSaving(false);
    }
  }

  const columns = [
    { key: 'donor', header: 'Donor', render: (r) => r.donor?.name || '—' },
    { key: 'bloodGroup', header: 'Group', render: (r) => <Badge className="bg-brand-50 text-brand-700">{r.bloodGroup}</Badge> },
    { key: 'hospital', header: 'Hospital', render: (r) => r.hospital?.name || '—' },
    { key: 'donationDate', header: 'Date', render: (r) => formatDate(r.donationDate) },
    {
      key: 'actions', header: 'Actions',
      render: (r) => (
        <div className="flex gap-2">
          <Button size="sm" variant="secondary" onClick={() => setReviewing({ donation: r, action: 'approve' })}>
            <CheckCircle2 className="h-3.5 w-3.5 text-green-600" /> Approve
          </Button>
          <Button size="sm" variant="secondary" onClick={() => setReviewing({ donation: r, action: 'reject' })}>
            <XCircle className="h-3.5 w-3.5 text-red-500" /> Reject
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div>
      <h1 className="mb-6 flex items-center gap-2 font-display text-2xl font-bold text-ink">
        <Droplet className="h-6 w-6 text-brand-500" /> Donation Requests
      </h1>
      <DataTable columns={columns} rows={data.data} isLoading={loading} emptyMessage="No pending donation requests" />
      <div className="mt-4"><Pagination page={data.pagination.page} totalPages={data.pagination.totalPages} onPageChange={setPage} /></div>

      <Modal
        open={!!reviewing}
        onClose={() => setReviewing(null)}
        title={reviewing?.action === 'approve' ? 'Approve Donation' : 'Reject Donation'}
        footer={
          <>
            <Button variant="secondary" onClick={() => setReviewing(null)}>Cancel</Button>
            <Button variant={reviewing?.action === 'approve' ? 'primary' : 'danger'} onClick={submitReview} isLoading={saving}>
              Confirm {reviewing?.action === 'approve' ? 'Approval' : 'Rejection'}
            </Button>
          </>
        }
      >
        <p className="mb-3 text-sm text-slate-600">
          {reviewing?.action === 'approve'
            ? 'This will mark the donor as eligible and automatically create a new blood unit in inventory.'
            : 'The donor will be notified that their donation could not be approved.'}
        </p>
        <Textarea label="Staff Notes (optional)" value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Add any relevant notes…" />
      </Modal>
    </div>
  );
}
