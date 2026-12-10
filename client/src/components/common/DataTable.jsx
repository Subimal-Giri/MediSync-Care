import EmptyState from './EmptyState.jsx';
import Skeleton from './Skeleton.jsx';

// Minimal, dependency-free data table: pass columns as
// [{ key, header, render? }] and rows as plain objects.
export default function DataTable({ columns, rows, isLoading, emptyMessage = 'No records found' }) {
  if (isLoading) return <Skeleton rows={5} />;
  if (!rows || rows.length === 0) return <EmptyState message={emptyMessage} />;

  return (
    <div className="overflow-x-auto rounded-xl border border-slate-100">
      <table className="min-w-full divide-y divide-slate-100 text-sm">
        <thead className="bg-slate-50">
          <tr>
            {columns.map((col) => (
              <th key={col.key} className="px-4 py-3 text-left font-semibold text-slate-500">
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 bg-white">
          {rows.map((row, i) => (
            <tr key={row._id || row.id || i} className="hover:bg-slate-50/60">
              {columns.map((col) => (
                <td key={col.key} className="px-4 py-3 text-ink">
                  {col.render ? col.render(row) : row[col.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
