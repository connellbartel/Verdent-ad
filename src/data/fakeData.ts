import type { UnifiedMetrics, PlatformMetrics, PostMetrics, FollowerSnapshot, Platform } from '../types/metrics';

function generateFollowerHistory(base: number, growth: number, days: number): FollowerSnapshot[] {
  const history: FollowerSnapshot[] = [];
  let count = base;
  for (let i = days; i >= 0; i--) {
    const date = new Date();
    date.setDate(date.getDate() - i);
    const delta = Math.floor((count * growth / 100 / 30) + (Math.sin(i * 0.7) * 300) + (i % 7 === 0 ? 1200 : 0));
    count += delta;
    history.push({ date: date.toISOString().split('T')[0], count, delta });
  }
  return history;
}

const IG_POSTS: PostMetrics[] = [
  { id: 'ig-1', platform: 'instagram', publishedAt: '2025-05-24', title: 'Reel: Morning Routine That Changed My Life', views: 284000, likes: 18420, comments: 1340, shares: 4200, engagementRate: 5.82, estimatedRevenue: 681.60, revenuePerView: 0.0024 },
  { id: 'ig-2', platform: 'instagram', publishedAt: '2025-05-21', title: 'Carousel: 7 Productivity Hacks', views: 156000, likes: 12800, comments: 890, shares: 3100, engagementRate: 4.12, estimatedRevenue: 374.40, revenuePerView: 0.0024 },
  { id: 'ig-3', platform: 'instagram', publishedAt: '2025-05-18', title: 'Story: Behind the Scenes Studio Tour', views: 98000, likes: 8200, comments: 620, shares: 1800, engagementRate: 3.28, estimatedRevenue: 235.20, revenuePerView: 0.0024 },
  { id: 'ig-4', platform: 'instagram', publishedAt: '2025-05-15', title: 'Reel: Outfit of the Day Spring Edit', views: 342000, likes: 24100, comments: 2100, shares: 5800, engagementRate: 7.84, estimatedRevenue: 820.80, revenuePerView: 0.0024 },
  { id: 'ig-5', platform: 'instagram', publishedAt: '2025-05-12', title: 'Photo: Sunset in Santorini', views: 89000, likes: 11200, comments: 540, shares: 2200, engagementRate: 3.42, estimatedRevenue: 213.60, revenuePerView: 0.0024 },
  { id: 'ig-6', platform: 'instagram', publishedAt: '2025-05-09', title: 'Reel: Quick Healthy Meal Prep', views: 412000, likes: 31200, comments: 3400, shares: 8900, engagementRate: 10.66, estimatedRevenue: 988.80, revenuePerView: 0.0024 },
  { id: 'ig-7', platform: 'instagram', publishedAt: '2025-05-06', title: 'Carousel: Top 5 Books This Month', views: 67000, likes: 5800, comments: 920, shares: 1400, engagementRate: 1.99, estimatedRevenue: 160.80, revenuePerView: 0.0024 },
  { id: 'ig-8', platform: 'instagram', publishedAt: '2025-05-03', title: 'Reel: Home Workout Challenge Day 1', views: 198000, likes: 15600, comments: 1800, shares: 4100, engagementRate: 5.27, estimatedRevenue: 475.20, revenuePerView: 0.0024 },
];

const YT_POSTS: PostMetrics[] = [
  { id: 'yt-1', platform: 'youtube', publishedAt: '2025-05-23', title: 'I Tried Every Viral Product So You Don\'t Have To', views: 892000, likes: 42300, comments: 5400, shares: 12000, engagementRate: 4.21, estimatedRevenue: 4282.00, revenuePerView: 0.0048 },
  { id: 'yt-2', platform: 'youtube', publishedAt: '2025-05-19', title: 'My $5000 Studio Setup Tour 2025', views: 534000, likes: 28900, comments: 3200, shares: 8400, engagementRate: 2.86, estimatedRevenue: 2563.20, revenuePerView: 0.0048 },
  { id: 'yt-3', platform: 'youtube', publishedAt: '2025-05-15', title: 'How I Edit Videos in Half the Time', views: 412000, likes: 22100, comments: 4100, shares: 6800, engagementRate: 2.33, estimatedRevenue: 1977.60, revenuePerView: 0.0048 },
  { id: 'yt-4', platform: 'youtube', publishedAt: '2025-05-11', title: 'Q&A: Answering Your Top Questions', views: 287000, likes: 15400, comments: 6200, shares: 3100, engagementRate: 1.74, estimatedRevenue: 1377.60, revenuePerView: 0.0048 },
  { id: 'yt-5', platform: 'youtube', publishedAt: '2025-05-07', title: 'NYC Vlog: 48 Hours in Manhattan', views: 623000, likes: 35200, comments: 4800, shares: 9200, engagementRate: 3.47, estimatedRevenue: 2990.40, revenuePerView: 0.0048 },
  { id: 'yt-6', platform: 'youtube', publishedAt: '2025-05-03', title: 'Monthly Favorites May 2025', views: 198000, likes: 12400, comments: 2100, shares: 3400, engagementRate: 1.26, estimatedRevenue: 950.40, revenuePerView: 0.0048 },
];

const TT_POSTS: PostMetrics[] = [
  { id: 'tt-1', platform: 'tiktok', publishedAt: '2025-05-25', title: 'POV: When the beat drops perfectly', views: 2100000, likes: 284000, comments: 12400, shares: 45000, engagementRate: 8.42, estimatedRevenue: 2520.00, revenuePerView: 0.0012 },
  { id: 'tt-2', platform: 'tiktok', publishedAt: '2025-05-23', title: 'Get Ready With Me for Date Night', views: 1340000, likes: 156000, comments: 8200, shares: 28000, engagementRate: 4.74, estimatedRevenue: 1608.00, revenuePerView: 0.0012 },
  { id: 'tt-3', platform: 'tiktok', publishedAt: '2025-05-21', title: 'Life hack that actually works #247', views: 890000, likes: 98000, comments: 5600, shares: 18000, engagementRate: 3.00, estimatedRevenue: 1068.00, revenuePerView: 0.0012 },
  { id: 'tt-4', platform: 'tiktok', publishedAt: '2025-05-19', title: 'Duet with @creator trending sound', views: 3200000, likes: 412000, comments: 24000, shares: 67000, engagementRate: 12.40, estimatedRevenue: 3840.00, revenuePerView: 0.0012 },
  { id: 'tt-5', platform: 'tiktok', publishedAt: '2025-05-17', title: 'Day in my life as a full-time creator', views: 780000, likes: 72000, comments: 4200, shares: 11000, engagementRate: 2.15, estimatedRevenue: 936.00, revenuePerView: 0.0012 },
  { id: 'tt-6', platform: 'tiktok', publishedAt: '2025-05-15', title: 'Recipe: 60-second pasta you NEED', views: 1560000, likes: 198000, comments: 9800, shares: 34000, engagementRate: 5.96, estimatedRevenue: 1872.00, revenuePerView: 0.0012 },
];

const TW_POSTS: PostMetrics[] = [
  { id: 'tw-1', platform: 'twitter', publishedAt: '2025-05-25', title: 'Thread: 10 creator economy lessons from 2025', views: 124000, likes: 4800, comments: 620, shares: 2200, engagementRate: 3.48, estimatedRevenue: 99.20, revenuePerView: 0.0008 },
  { id: 'tw-2', platform: 'twitter', publishedAt: '2025-05-22', title: 'Hot take: AI won\'t replace creators (here\'s why)', views: 89000, likes: 3200, comments: 840, shares: 1800, engagementRate: 2.67, estimatedRevenue: 71.20, revenuePerView: 0.0008 },
  { id: 'tw-3', platform: 'twitter', publishedAt: '2025-05-19', title: 'Poll: What content do you want next?', views: 56000, likes: 1800, comments: 1200, shares: 420, engagementRate: 1.56, estimatedRevenue: 44.80, revenuePerView: 0.0008 },
  { id: 'tw-4', platform: 'twitter', publishedAt: '2025-05-16', title: 'Personal update: big announcement coming', views: 142000, likes: 8900, comments: 1400, shares: 3200, engagementRate: 6.16, estimatedRevenue: 113.60, revenuePerView: 0.0008 },
  { id: 'tw-5', platform: 'twitter', publishedAt: '2025-05-13', title: 'Advice thread for aspiring creators', views: 78000, likes: 3600, comments: 920, shares: 1600, engagementRate: 2.80, estimatedRevenue: 62.40, revenuePerView: 0.0008 },
];

function buildPlatform(platform: Platform, base: number, growth: number, posts: PostMetrics[]): PlatformMetrics {
  const followerHistory = generateFollowerHistory(base, growth, 90);
  const totalFollowers = followerHistory[followerHistory.length - 1].count;
  const totalRevenue = posts.reduce((s, p) => s + p.estimatedRevenue, 0);
  const avgEngagementRate = parseFloat((posts.reduce((s, p) => s + p.engagementRate, 0) / posts.length).toFixed(2));

  return {
    platform,
    followerHistory,
    totalFollowers,
    avgEngagementRate,
    totalRevenue,
    revenuePerPost: parseFloat((totalRevenue / posts.length).toFixed(2)),
    posts,
  };
}

const igMetrics = buildPlatform('instagram', 128400, 2.8, IG_POSTS);
const ytMetrics = buildPlatform('youtube', 342000, 3.1, YT_POSTS);
const ttMetrics = buildPlatform('tiktok', 520000, 5.8, TT_POSTS);
const twMetrics = buildPlatform('twitter', 87300, 1.2, TW_POSTS);

const allPosts = [...IG_POSTS, ...YT_POSTS, ...TT_POSTS, ...TW_POSTS];
const topPosts = [...allPosts].sort((a, b) => b.estimatedRevenue - a.estimatedRevenue).slice(0, 10);

const totalFollowers = igMetrics.totalFollowers + ytMetrics.totalFollowers + ttMetrics.totalFollowers + twMetrics.totalFollowers;
const followerGrowth30d = [igMetrics, ytMetrics, ttMetrics, twMetrics].reduce((s, pm) => {
  const h = pm.followerHistory;
  return s + (h[h.length - 1].count - h[h.length - 30].count);
}, 0);

export const FAKE_METRICS: UnifiedMetrics = {
  lastRefreshed: new Date().toISOString(),
  platforms: {
    instagram: igMetrics,
    youtube: ytMetrics,
    tiktok: ttMetrics,
    twitter: twMetrics,
  },
  aggregate: {
    totalFollowers,
    followerGrowth30d,
    avgEngagementRate: parseFloat(((igMetrics.avgEngagementRate + ytMetrics.avgEngagementRate + ttMetrics.avgEngagementRate + twMetrics.avgEngagementRate) / 4).toFixed(2)),
    totalRevenue30d: parseFloat((igMetrics.totalRevenue + ytMetrics.totalRevenue + ttMetrics.totalRevenue + twMetrics.totalRevenue).toFixed(2)),
    topPosts,
  },
};
