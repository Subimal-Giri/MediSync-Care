import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

// data: [{ bloodGroup: 'O+', units: 24 }, ...]
export default function BloodStockChart({ data = [] }) {
  return (
    <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-card">
      <h3 className="mb-4 font-display text-base font-semibold text-ink">Blood Stock by Group</h3>
      <ResponsiveContainer width="100%" height={260}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F5F9" />
          <XAxis dataKey="bloodGroup" tick={{ fontSize: 12, fill: '#64748B' }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fontSize: 12, fill: '#64748B' }} axisLine={false} tickLine={false} />
          <Tooltip cursor={{ fill: '#FEF2F2' }} contentStyle={{ borderRadius: 12, border: '1px solid #F1F5F9', fontSize: 13 }} />
          <Bar dataKey="units" fill="#E11D1D" radius={[6, 6, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
