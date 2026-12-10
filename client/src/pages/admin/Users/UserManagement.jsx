import { useEffect, useState } from 'react';
import { toast } from 'sonner';
import { Users } from 'lucide-react';
import DataTable from '../../../components/common/DataTable.jsx';
import Badge from '../../../components/common/Badge.jsx';
import SearchBar from '../../../components/common/SearchBar.jsx';
import Select from '../../../components/common/Select.jsx';
import Button from '../../../components/common/Button.jsx';
import Pagination from '../../../components/common/Pagination.jsx';
import { useDebounce } from '../../../hooks/useDebounce';
import api from '../../../services/api';
import { formatDate } from '../../../utils/formatters';

const ROLE_OPTIONS = ['ADMIN', 'BLOOD_STAFF', 'HOSPITAL_STAFF', 'USER'];

export default function UserManagement() {
  const [search, setSearch] = useState('');
  const [role, setRole] = useState('');
  const [page, setPage] = useState(1);
  const [data, setData] = useState({ data: [], pagination: { page: 1, totalPages: 1 } });
  const [loading, setLoading] = useState(true);
  const debouncedSearch = useDebounce(search);

  function load() {
    setLoading(true);
    api.get('/admin/users', { params: { search: debouncedSearch, role, page, limit: 10 } })
      .then((res) => setData(res.data.data))
      .finally(() => setLoading(false));
  }
  useEffect(load, [debouncedSearch, role, page]);

  async function deactivate(id) {
    try {
      await api.delete(`/admin/users/${id}`);
      toast.success('User deactivated');
      load();
    } catch {
      toast.error('Could not deactivate user');
    }
  }

  const columns = [
    { key: 'name', header: 'Name' },
    { key: 'email', header: 'Email' },
    { key: 'role', header: 'Role', render: (r) => <Badge className="bg-slate-100 text-slate-700">{r.role}</Badge> },
    { key: 'userType', header: 'Type', render: (r) => r.userType || '—' },
    { key: 'isActive', header: 'Status', render: (r) => <Badge className={r.isActive ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}>{r.isActive ? 'Active' : 'Inactive'}</Badge> },
    { key: 'createdAt', header: 'Joined', render: (r) => formatDate(r.createdAt) },
    { key: 'actions', header: '', render: (r) => r.isActive && <Button size="sm" variant="secondary" onClick={() => deactivate(r._id)}>Deactivate</Button> },
  ];

  return (
    <div>
      <h1 className="mb-6 flex items-center gap-2 font-display text-2xl font-bold text-ink">
        <Users className="h-6 w-6 text-brand-500" /> User Management
      </h1>

      <div className="mb-4 flex flex-col gap-3 sm:flex-row">
        <SearchBar value={search} onChange={setSearch} placeholder="Search by name or email…" className="sm:max-w-xs" />
        <Select value={role} onChange={(e) => setRole(e.target.value)} options={ROLE_OPTIONS} placeholder="All roles" className="sm:max-w-[200px]" />
      </div>

      <DataTable columns={columns} rows={data.data} isLoading={loading} emptyMessage="No users found" />
      <div className="mt-4"><Pagination page={data.pagination.page} totalPages={data.pagination.totalPages} onPageChange={setPage} /></div>
    </div>
  );
}
