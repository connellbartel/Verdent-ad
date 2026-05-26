import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import type { FollowerSnapshot } from '../../types/metrics';
import { formatNumber, formatDate } from '../../utils/formatters';

interface Props {
  data: FollowerSnapshot[];
  color?: string;
  label?: string;
}

export function FollowerGrowthChart({ data, color = '#3b82f6', label = 'Followers' }: Props) {
  const chartData = data.map(d => ({ date: formatDate(d.date), followers: d.count, delta: d.delta }));

  return (
    <ResponsiveContainer width="100%" height={280}>
      <LineChart data={chartData} margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
        <XAxis dataKey="date" tick={{ fill: '#94a3b8', fontSize: 11 }} tickLine={false} interval={Math.floor(chartData.length / 6)} />
        <YAxis tickFormatter={formatNumber} tick={{ fill: '#94a3b8', fontSize: 11 }} tickLine={false} axisLine={false} />
        <Tooltip
          contentStyle={{ background: '#1e293b', border: '1px solid #334155', borderRadius: '0.5rem', color: '#f8fafc' }}
          formatter={(v) => [formatNumber(Number(v)), label]}
        />
        <Legend wrapperStyle={{ color: '#94a3b8', fontSize: 12 }} />
        <Line type="monotone" dataKey="followers" name={label} stroke={color} strokeWidth={2} dot={false} activeDot={{ r: 4 }} />
      </LineChart>
    </ResponsiveContainer>
  );
}
