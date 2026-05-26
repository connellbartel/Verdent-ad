import { useMetricsStore } from '../../store/metricsStore';
import { StatCard } from '../cards/StatCard';
import { PostTable } from '../cards/PostTable';
import { ChartCard } from '../layout/ChartCard';
import { MultiPlatformGrowthChart } from '../charts/MultiPlatformGrowthChart';
import { EngagementRateChart } from '../charts/EngagementRateChart';
import { RevenuePerPostChart } from '../charts/RevenuePerPostChart';
import { formatNumber, formatCurrency, formatPercent } from '../../utils/formatters';

export function OverviewView() {
  const { metrics } = useMetricsStore();
  if (!metrics) return null;

  const { aggregate, platforms } = metrics;
  const allPosts = Object.values(platforms).flatMap(p => p?.posts ?? []);

  const growth30dPct = aggregate.totalFollowers > 0
    ? ((aggregate.followerGrowth30d / (aggregate.totalFollowers - aggregate.followerGrowth30d)) * 100)
    : 0;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      {/* KPI Row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem' }}>
        <StatCard
          title="Total Followers"
          value={formatNumber(aggregate.totalFollowers)}
          delta={`${formatNumber(aggregate.followerGrowth30d)} in 30d`}
          deltaPositive={aggregate.followerGrowth30d > 0}
          icon="👥"
          accent="#3b82f6"
        />
        <StatCard
          title="30d Follower Growth"
          value={formatPercent(growth30dPct)}
          delta={growth30dPct > 0 ? 'Growing' : 'Declining'}
          deltaPositive={growth30dPct > 0}
          icon="📈"
          accent="#10b981"
        />
        <StatCard
          title="Avg Engagement Rate"
          value={formatPercent(aggregate.avgEngagementRate)}
          delta={aggregate.avgEngagementRate >= 3 ? 'Above average' : 'Below average'}
          deltaPositive={aggregate.avgEngagementRate >= 3}
          icon="💬"
          accent="#f59e0b"
        />
        <StatCard
          title="Revenue (30 Days)"
          value={formatCurrency(aggregate.totalRevenue30d)}
          delta="across all platforms"
          deltaPositive={true}
          icon="💰"
          accent="#10b981"
        />
      </div>

      {/* Charts Row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '1.5rem' }}>
        <ChartCard title="Follower Growth (90 Days)" subtitle="All platforms combined">
          <MultiPlatformGrowthChart platforms={platforms} />
        </ChartCard>
        <ChartCard title="Engagement Rate by Post" subtitle="Most recent 15 posts across platforms">
          <EngagementRateChart posts={allPosts} />
        </ChartCard>
      </div>

      {/* Revenue per Post */}
      <ChartCard title="Top Revenue per Post" subtitle="Estimated earnings by post (all platforms)">
        <RevenuePerPostChart posts={[...allPosts].sort((a, b) => b.estimatedRevenue - a.estimatedRevenue)} />
      </ChartCard>

      {/* Top Posts Table */}
      <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: '0.75rem', padding: '1.5rem' }}>
        <h3 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: '1rem', color: 'var(--text-main)' }}>Top Performing Posts</h3>
        <PostTable posts={aggregate.topPosts} />
      </div>
    </div>
  );
}
