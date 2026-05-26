import { useMetricsStore } from '../../store/metricsStore';
import { StatCard } from '../cards/StatCard';
import { PostTable } from '../cards/PostTable';
import { ChartCard } from '../layout/ChartCard';
import { FollowerGrowthChart } from '../charts/FollowerGrowthChart';
import { EngagementRateChart } from '../charts/EngagementRateChart';
import { RevenuePerPostChart } from '../charts/RevenuePerPostChart';
import { formatNumber, formatCurrency, formatPercent } from '../../utils/formatters';
import type { Platform } from '../../types/metrics';

const PLATFORM_CONFIG: Record<Platform, { label: string; color: string; icon: string }> = {
  instagram: { label: 'Instagram', color: '#ec4899', icon: '◉' },
  youtube:   { label: 'YouTube',   color: '#ef4444', icon: '▶' },
  tiktok:    { label: 'TikTok',    color: '#06b6d4', icon: '♪' },
  twitter:   { label: 'Twitter/X', color: '#3b82f6', icon: '✕' },
};

const PLATFORM_LIVE: Record<Platform, boolean> = {
  instagram: !!import.meta.env.VITE_IG_TOKEN,
  youtube:   !!import.meta.env.VITE_YT_KEY,
  tiktok:    false,
  twitter:   !!import.meta.env.VITE_TW_TOKEN,
};

interface Props { platform: Platform; }

export function PlatformView({ platform }: Props) {
  const { metrics } = useMetricsStore();
  const pm = metrics?.platforms[platform];
  const cfg = PLATFORM_CONFIG[platform];
  const isLive = PLATFORM_LIVE[platform];

  if (!pm) return <p style={{ color: 'var(--text-muted)', padding: '2rem' }}>No data available.</p>;

  const history30 = pm.followerHistory.slice(-30);
  const startCount = history30[0]?.count ?? 0;
  const endCount = history30[history30.length - 1]?.count ?? 0;
  const growth30d = endCount - startCount;
  const growth30dPct = startCount > 0 ? ((growth30d / startCount) * 100) : 0;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      {/* Platform header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '1rem 1.5rem', background: `${cfg.color}11`, border: `1px solid ${cfg.color}33`, borderRadius: '0.75rem' }}>
        <span style={{ fontSize: '1.5rem', color: cfg.color }}>{cfg.icon}</span>
        <div>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--text-main)' }}>{cfg.label}</h2>
          <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
            {isLive ? '🟢 Live API connected' : '🟡 Mock data — add API credentials to connect'}
          </p>
        </div>
      </div>

      {/* KPIs */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
        <StatCard title="Total Followers" value={formatNumber(pm.totalFollowers)} icon="👥" accent={cfg.color} />
        <StatCard title="30d Growth" value={formatNumber(growth30d)} delta={`${growth30dPct.toFixed(1)}%`} deltaPositive={growth30d > 0} icon="📈" accent={cfg.color} />
        <StatCard title="Avg Engagement" value={formatPercent(pm.avgEngagementRate)} deltaPositive={pm.avgEngagementRate >= 3} icon="💬" accent={cfg.color} />
        <StatCard title="Total Revenue" value={formatCurrency(pm.totalRevenue)} icon="💰" accent={cfg.color} />
        <StatCard title="Revenue / Post" value={formatCurrency(pm.revenuePerPost)} icon="📊" accent={cfg.color} />
      </div>

      {/* Charts */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(380px, 1fr))', gap: '1.5rem' }}>
        <ChartCard title="Follower Growth (90 Days)">
          <FollowerGrowthChart data={pm.followerHistory} color={cfg.color} label={cfg.label} />
        </ChartCard>
        <ChartCard title="Engagement Rate by Post">
          <EngagementRateChart posts={pm.posts} />
        </ChartCard>
      </div>

      <ChartCard title="Revenue per Post" subtitle={`Estimated earnings per ${cfg.label} post`}>
        <RevenuePerPostChart posts={[...pm.posts].sort((a, b) => b.estimatedRevenue - a.estimatedRevenue)} />
      </ChartCard>

      {/* Posts table */}
      <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: '0.75rem', padding: '1.5rem' }}>
        <h3 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: '1rem' }}>All Posts</h3>
        <PostTable posts={pm.posts} />
      </div>
    </div>
  );
}
