import { useEffect } from 'react';
import { Sidebar } from './components/layout/Sidebar';
import { OverviewView } from './components/views/OverviewView';
import { PlatformView } from './components/views/PlatformView';
import { useMetricsStore } from './store/metricsStore';
import type { Platform } from './types/metrics';

const PLATFORMS: Platform[] = ['instagram', 'youtube', 'tiktok', 'twitter'];

export function App() {
  const { activeTab, loading, error, metrics, startAutoRefresh, stopAutoRefresh } = useMetricsStore();

  useEffect(() => {
    startAutoRefresh(5 * 60 * 1000);
    return () => stopAutoRefresh();
  }, []);

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: 'var(--bg-base)' }}>
      <Sidebar />

      <main style={{ flex: 1, padding: '2rem', overflowY: 'auto', minWidth: 0 }}>
        {/* Page header */}
        <div style={{ marginBottom: '1.75rem' }}>
          <h1 style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--text-main)' }}>
            {activeTab === 'overview' ? 'Overview' : activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}
          </h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', marginTop: '0.25rem' }}>
            Creator analytics across all connected platforms
          </p>
        </div>

        {/* Loading skeleton */}
        {loading && !metrics && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {[1, 2, 3].map(i => (
              <div key={i} style={{ height: '120px', background: 'var(--bg-card)', borderRadius: '0.75rem', border: '1px solid var(--border-color)', animation: 'pulse 1.5s infinite' }} />
            ))}
          </div>
        )}

        {/* Error state */}
        {error && (
          <div style={{ padding: '1rem 1.5rem', background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.3)', borderRadius: '0.75rem', color: '#ef4444' }}>
            Failed to load metrics: {error}
          </div>
        )}

        {/* Views */}
        {metrics && (
          <>
            {activeTab === 'overview' && <OverviewView />}
            {PLATFORMS.map(p => activeTab === p && <PlatformView key={p} platform={p} />)}
          </>
        )}
      </main>

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }
      `}</style>
    </div>
  );
}
