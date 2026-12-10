import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts';

const COLORS = { AVAILABLE: '#22C55E', OCCUPIED: '#E11D1D', RESERVED: '#F59E0B', MAINTENANCE: '#94A3B8', OUT_OF_SERVICE: '#475569' };

// data: [{ status: 'AVAILABLE', count: 12 }, ...]
export default function BedOccupancyChart({ data = [] }) {
  return (
    <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-card">
      <h3 className="mb-4 font-display text-base font-semibold text-ink">Bed Occupancy</h3>
      <ResponsiveContainer width="100%" height={260}>
        <PieChart>
          <Pie data={data} dataKey="count" nameKey="status" innerRadius={60} outerRadius={90} paddingAngle={3}>
            {data.map((entry, i) => (
              <Cell key={i} fill={COLORS[entry.status] || '#CBD5E1'} />
            ))}
          </Pie>
          <Tooltip contentStyle={{ borderRadius: 12, border: '1px solid #F1F5F9', fontSize: 13 }} />
          <Legend iconType="circle" wrapperStyle={{ fontSize: 12 }} />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
