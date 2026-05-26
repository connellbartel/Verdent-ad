import type { IPlatformAdapter } from '../adapters/AdapterInterface';
import type { PlatformMetrics, UnifiedMetrics } from '../types/metrics';

export async function buildPlatformMetrics(adapter: IPlatformAdapter): Promise<PlatformMetrics> {
  const [history, posts] = await Promise.all([
    adapter.fetchFollowerHistory(90),
    adapter.fetchPostMetrics(20),
  ]);

  const totalFollowers = history.at(-1)?.count ?? 0;
  const totalRevenue = posts.reduce((s, p) => s + p.estimatedRevenue, 0);
  const avgEngagementRate = posts.length
    ? parseFloat((posts.reduce((s, p) => s + p.engagementRate, 0) / posts.length).toFixed(2))
    : 0;

  return {
    platform: adapter.platform,
    followerHistory: history,
    totalFollowers,
    avgEngagementRate,
    totalRevenue,
    revenuePerPost: posts.length ? parseFloat((totalRevenue / posts.length).toFixed(2)) : 0,
    posts,
  };
}

export async function aggregateMetrics(adapters: IPlatformAdapter[]): Promise<UnifiedMetrics> {
  const results = await Promise.all(adapters.map(buildPlatformMetrics));
  const platforms = Object.fromEntries(results.map(r => [r.platform, r])) as UnifiedMetrics['platforms'];

  const allPosts = results.flatMap(r => r.posts);
  const topPosts = [...allPosts].sort((a, b) => b.estimatedRevenue - a.estimatedRevenue).slice(0, 10);

  const totalFollowers = results.reduce((s, r) => s + r.totalFollowers, 0);
  const followerGrowth30d = results.reduce((s, r) => {
    const h = r.followerHistory;
    if (h.length < 30) return s;
    const start = h[h.length - 30]?.count ?? 0;
    const end = h[h.length - 1]?.count ?? 0;
    return s + (end - start);
  }, 0);

  const avgEngagementRate = results.length
    ? parseFloat((results.reduce((s, r) => s + r.avgEngagementRate, 0) / results.length).toFixed(2))
    : 0;

  const totalRevenue30d = results.reduce((s, r) => {
    const recent = r.posts.filter(p => {
      const daysAgo = (Date.now() - new Date(p.publishedAt).getTime()) / 86400000;
      return daysAgo <= 30;
    });
    return s + recent.reduce((ps, p) => ps + p.estimatedRevenue, 0);
  }, 0);

  return {
    lastRefreshed: new Date().toISOString(),
    platforms,
    aggregate: { totalFollowers, followerGrowth30d, avgEngagementRate, totalRevenue30d, topPosts },
  };
}
