import type { PostMetrics } from '../../types/metrics';
import { formatCurrency, formatNumber, formatPercent } from '../../utils/formatters';

const PLATFORM_COLORS: Record<string, string> = {
  instagram: '#ec4899',
  youtube: '#ef4444',
  tiktok: '#06b6d4',
  twitter: '#3b82f6',
};

interface PostTableProps {
  posts: PostMetrics[];
}

export function PostTable({ posts }: PostTableProps) {
  return (
    <div style={{ overflowX: 'auto' }}>
      <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.875rem' }}>
        <thead>
          <tr>
            {['Post', 'Platform', 'Date', 'Views', 'Likes', 'Engagement', 'Revenue', 'Rev/View'].map(h => (
              <th key={h} style={{ padding: '0.75rem 1rem', borderBottom: '1px solid var(--border-color)', color: 'var(--text-muted)', fontWeight: 600, fontSize: '0.75rem', textTransform: 'uppercase', whiteSpace: 'nowrap' }}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {posts.map(p => (
            <tr key={p.id} style={{ transition: 'background 0.15s' }} onMouseEnter={e => (e.currentTarget.style.background = 'rgba(255,255,255,0.03)')} onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}>
              <td style={{ padding: '0.75rem 1rem', borderBottom: '1px solid var(--border-color)', maxWidth: '200px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{p.title}</td>
              <td style={{ padding: '0.75rem 1rem', borderBottom: '1px solid var(--border-color)' }}>
                <span style={{ background: `${PLATFORM_COLORS[p.platform]}22`, color: PLATFORM_COLORS[p.platform], borderRadius: '9999px', padding: '0.2rem 0.6rem', fontSize: '0.7rem', fontWeight: 700, textTransform: 'capitalize' }}>{p.platform}</span>
              </td>
              <td style={{ padding: '0.75rem 1rem', borderBottom: '1px solid var(--border-color)', color: 'var(--text-muted)' }}>{p.publishedAt}</td>
              <td style={{ padding: '0.75rem 1rem', borderBottom: '1px solid var(--border-color)' }}>{formatNumber(p.views)}</td>
              <td style={{ padding: '0.75rem 1rem', borderBottom: '1px solid var(--border-color)' }}>{formatNumber(p.likes)}</td>
              <td style={{ padding: '0.75rem 1rem', borderBottom: '1px solid var(--border-color)', color: p.engagementRate >= 3 ? 'var(--accent-success)' : 'var(--text-main)' }}>{formatPercent(p.engagementRate)}</td>
              <td style={{ padding: '0.75rem 1rem', borderBottom: '1px solid var(--border-color)', color: 'var(--accent-success)', fontWeight: 600 }}>{formatCurrency(p.estimatedRevenue)}</td>
              <td style={{ padding: '0.75rem 1rem', borderBottom: '1px solid var(--border-color)', color: 'var(--text-muted)' }}>${p.revenuePerView.toFixed(4)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
