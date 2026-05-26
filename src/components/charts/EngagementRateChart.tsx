import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, ReferenceLine } from 'recharts';
import type { PostMetrics } from '../../types/metrics';

interface Props {
  posts: PostMetrics[];
}

export function EngagementRateChart({ posts }: Props) {
  const data = posts.slice(0, 15).map(p => ({
    name: p.title.slice(0, 20),
    rate: p.engagementRate,
    platform: p.platform,
  }));

  return (
    <ResponsiveContainer width="100%" height={280}>
      <BarChart data={data} margin={{ top: 5, right: 20, left: 0, bottom: 60 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
        <XAxis dataKey="name" tick={{ fill: '#94a3b8', fontSize: 10 }} tickLine={false} angle={-35} textAnchor="end" interval={0} />
        <YAxis tickFormatter={v => `${v}%`} tick={{ fill: '#94a3b8', fontSize: 11 }} tickLine={false} axisLine={false} />
        <Tooltip
          contentStyle={{ background: '#1e293b', border: '1px solid #334155', borderRadius: '0.5rem', color: '#f8fafc' }}
          formatter={(v) => [`${Number(v).toFixed(2)}%`, 'Engagement Rate']}
        />
        <ReferenceLine y={3} stroke="#f59e0b" strokeDasharray="4 4" label={{ value: 'Avg 3%', fill: '#f59e0b', fontSize: 11 }} />
        <Bar dataKey="rate" name="Engagement %" fill="#3b82f6" radius={[3, 3, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}
