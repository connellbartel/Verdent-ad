export type Platform = 'instagram' | 'youtube' | 'tiktok' | 'twitter';

export interface FollowerSnapshot {
  date: string;
  count: number;
  delta: number;
}

export interface PostMetrics {
  id: string;
  platform: Platform;
  publishedAt: string;
  title: string;
  thumbnailUrl?: string;
  views: number;
  likes: number;
  comments: number;
  shares: number;
  engagementRate: number;
  estimatedRevenue: number;
  revenuePerView: number;
}

export interface PlatformMetrics {
  platform: Platform;
  followerHistory: FollowerSnapshot[];
  totalFollowers: number;
  avgEngagementRate: number;
  totalRevenue: number;
  revenuePerPost: number;
  posts: PostMetrics[];
}

export interface UnifiedMetrics {
  lastRefreshed: string;
  platforms: Partial<Record<Platform, PlatformMetrics>>;
  aggregate: {
    totalFollowers: number;
    followerGrowth30d: number;
    avgEngagementRate: number;
    totalRevenue30d: number;
    topPosts: PostMetrics[];
  };
}
