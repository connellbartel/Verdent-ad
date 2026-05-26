import { create } from 'zustand';
import type { UnifiedMetrics, Platform } from '../types/metrics';
import { FAKE_METRICS } from '../data/fakeData';

interface MetricsState {
  metrics: UnifiedMetrics | null;
  loading: boolean;
  error: string | null;
  activeTab: Platform | 'overview';
  refreshIntervalId: ReturnType<typeof setInterval> | null;
  fetch(): Promise<void>;
  startAutoRefresh(ms?: number): void;
  stopAutoRefresh(): void;
  setActiveTab(tab: Platform | 'overview'): void;
}

export const useMetricsStore = create<MetricsState>((set, get) => ({
  metrics: FAKE_METRICS,
  loading: false,
  error: null,
  activeTab: 'overview',
  refreshIntervalId: null,

  async fetch() {
    set({ metrics: { ...FAKE_METRICS, lastRefreshed: new Date().toISOString() } });
  },

  startAutoRefresh(_ms = 5 * 60 * 1000) {
    // No-op for demo — data is already loaded instantly
  },

  stopAutoRefresh() {
    const { refreshIntervalId } = get();
    if (refreshIntervalId) clearInterval(refreshIntervalId);
    set({ refreshIntervalId: null });
  },

  setActiveTab(tab) { set({ activeTab: tab }); },
}));
