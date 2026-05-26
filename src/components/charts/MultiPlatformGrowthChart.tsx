import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import type { PlatformMetrics } from '../../types/metrics';
import { formatNumber, formatDate } from '../../utils/formatters';

const COLORS: Record<string, string> = {
  instagram: '#ec4899',
  youtube: '#ef4444',
  tiktok: '#06b6d4',
  twitter: '#3b82f6',
};

interface Props {
  platforms: Partial<Record<string, PlatformMetrics>>;
}

export function MultiPlatformGrowthChart({ platforms }: Props) {
  const entries = Object.values(platforms).filter(Boolean) as PlatformMetrics[];
  if (!entries.length) return null;

  const maxLen = Math.max(...entries.map(p => p.followerHistory.length));
  const baseHistory = entries[0].followerHistory;

  const data = baseHistory.map((snapshot, i) => {
    const point: Record<string, string | number> = { date: formatDate(snapshot.date) };
    for (const pm of entries) {
      const h = pm.followerHistory[i];
      if (h) point[pm.platform] = h.count;
    }
    return point;
  });

  return (
    <ResponsiveContainer width="100%" height={300}>
      <LineChart data={data} margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
        <XAxis dataKey="date" tick={{ fill: '#94a3b8', fontSize: 11 }} tickLine={false} interval={Math.floor(maxLen / 6)} />
        <YAxis tickFormatter={formatNumber} tick={{ fill: '#94a3b8', fontSize: 11 }} tickLine={false} axisLine={false} />
        <Tooltip
          contentStyle={{ background: '#1e293b', border: '1px solid #334155', borderRadius: '0.5rem', color: '#f8fafc' }}
          formatter={(v, name) => [formatNumber(Number(v)), String(name)]}
        />
        <Legend wrapperStyle={{ color: '#94a3b8', fontSize: 12 }} />
        {entries.map(pm => (
          <Line key={pm.platform} type="monotone" dataKey={pm.platform} stroke={COLORS[pm.platform]} strokeWidth={2} dot={false} activeDot={{ r: 4 }} />
        ))}
      </LineChart>
    </ResponsiveContainer>
  );
}
