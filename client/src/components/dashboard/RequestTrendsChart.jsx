import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend } from 'recharts';

// data: { blood: [{_id: date, count}], bed: [{_id: date, count}] }
export default function RequestTrendsChart({ data }) {
  const merged = mergeSeries(data?.blood || [], data?.bed || []);
  return (
    <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-card">
      <h3 className="mb-4 font-display text-base font-semibold text-ink">Request Trends (30 days)</h3>
      <ResponsiveContainer width="100%" height={280}>
        <LineChart data={merged}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F5F9" />
          <XAxis dataKey="date" tick={{ fontSize: 11, fill: '#64748B' }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fontSize: 12, fill: '#64748B' }} axisLine={false} tickLine={false} />
          <Tooltip contentStyle={{ borderRadius: 12, border: '1px solid #F1F5F9', fontSize: 13 }} />
          <Legend wrapperStyle={{ fontSize: 12 }} />
          <Line type="monotone" dataKey="blood" name="Blood requests" stroke="#E11D1D" strokeWidth={2} dot={false} />
          <Line type="monotone" dataKey="bed" name="Bed requests" stroke="#2563EB" strokeWidth={2} dot={false} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

function mergeSeries(bloodSeries, bedSeries) {
  const map = new Map();
  bloodSeries.forEach((d) => map.set(d._id, { date: d._id, blood: d.count, bed: 0 }));
  bedSeries.forEach((d) => {
    const existing = map.get(d._id) || { date: d._id, blood: 0, bed: 0 };
    existing.bed = d.count;
    map.set(d._id, existing);
  });
  return Array.from(map.values()).sort((a, b) => a.date.localeCompare(b.date));
}
