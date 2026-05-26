import type { Platform } from '../../types/metrics';
import { useMetricsStore } from '../../store/metricsStore';

const TABS: { id: Platform | 'overview'; label: string; icon: string }[] = [
  { id: 'overview', label: 'Overview', icon: '◈' },
  { id: 'instagram', label: 'Instagram', icon: '◉' },
  { id: 'youtube', label: 'YouTube', icon: '▶' },
  { id: 'tiktok', label: 'TikTok', icon: '♪' },
  { id: 'twitter', label: 'Twitter / X', icon: '✕' },
];

const PLATFORM_ACCENT: Record<string, string> = {
  overview: '#3b82f6',
  instagram: '#ec4899',
  youtube: '#ef4444',
  tiktok: '#06b6d4',
  twitter: '#3b82f6',
};

export function Sidebar() {
  const { activeTab, setActiveTab, metrics, fetch, loading } = useMetricsStore();

  return (
    <aside style={{
      width: '220px', minWidth: '220px', background: 'var(--bg-card)',
      borderRight: '1px solid var(--border-color)', display: 'flex', flexDirection: 'column',
      padding: '1.5rem 0', gap: 0, minHeight: '100vh',
    }}>
      <div style={{ padding: '0 1.25rem 1.5rem', borderBottom: '1px solid var(--border-color)' }}>
        <h1 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-main)', letterSpacing: '-0.01em' }}>Creator Analytics</h1>
        <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>Unified Dashboard</p>
      </div>

      <nav style={{ flex: 1, padding: '1rem 0.75rem', display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
        {TABS.map(tab => {
          const active = activeTab === tab.id;
          const accent = PLATFORM_ACCENT[tab.id];
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              style={{
                display: 'flex', alignItems: 'center', gap: '0.625rem',
                padding: '0.6rem 0.75rem', borderRadius: '0.5rem', border: 'none', cursor: 'pointer',
                background: active ? `${accent}22` : 'transparent',
                color: active ? accent : 'var(--text-muted)',
                fontWeight: active ? 700 : 500, fontSize: '0.875rem',
                transition: 'all 0.15s', width: '100%', textAlign: 'left',
                borderLeft: active ? `3px solid ${accent}` : '3px solid transparent',
              }}
            >
              <span style={{ fontSize: '1rem' }}>{tab.icon}</span>
              {tab.label}
            </button>
          );
        })}
      </nav>

      <div style={{ padding: '1rem 1.25rem', borderTop: '1px solid var(--border-color)' }}>
        <button
          onClick={() => fetch()}
          disabled={loading}
          style={{
            width: '100%', padding: '0.5rem', borderRadius: '0.5rem', border: '1px solid var(--border-color)',
            background: 'transparent', color: loading ? 'var(--text-muted)' : 'var(--text-main)',
            fontSize: '0.8rem', cursor: loading ? 'not-allowed' : 'pointer', transition: 'all 0.15s',
          }}
        >
          {loading ? '⟳ Refreshing...' : '⟳ Refresh Data'}
        </button>
        {metrics && (
          <p style={{ fontSize: '0.65rem', color: 'var(--text-muted)', marginTop: '0.5rem', textAlign: 'center' }}>
            Updated {new Date(metrics.lastRefreshed).toLocaleTimeString()}
          </p>
        )}
      </div>
    </aside>
  );
}
