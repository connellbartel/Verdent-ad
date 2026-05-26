import type { IPlatformAdapter } from '../AdapterInterface';
import type { FollowerSnapshot, PostMetrics } from '../../types/metrics';
import { MockAdapter } from '../mock/MockAdapter';

export class InstagramAdapter implements IPlatformAdapter {
  platform = 'instagram' as const;
  private token: string | undefined;
  private mock = new MockAdapter('instagram');

  constructor() {
    this.token = import.meta.env.VITE_IG_TOKEN as string | undefined;
  }

  isConfigured(): boolean {
    return !!this.token;
  }

  async fetchFollowerHistory(days: number): Promise<FollowerSnapshot[]> {
    if (!this.isConfigured()) return this.mock.fetchFollowerHistory(days);

    try {
      // Instagram Graph API: /me/insights?metric=follower_count&period=day
      const url = `https://graph.instagram.com/me/insights?metric=follower_count&period=day&access_token=${this.token}`;
      const res = await fetch(url);
      if (!res.ok) throw new Error('Instagram API error');
      const data = await res.json();
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      return (data.data[0]?.values ?? []).slice(-days).map((v: any) => ({
        date: v.end_time?.split('T')[0] ?? '',
        count: v.value,
        delta: 0,
      }));
    } catch {
      return this.mock.fetchFollowerHistory(days);
    }
  }

  async fetchPostMetrics(limit: number): Promise<PostMetrics[]> {
    if (!this.isConfigured()) return this.mock.fetchPostMetrics(limit);

    try {
      const fields = 'id,caption,timestamp,like_count,comments_count,media_type';
      const url = `https://graph.instagram.com/me/media?fields=${fields}&limit=${limit}&access_token=${this.token}`;
      const res = await fetch(url);
      if (!res.ok) throw new Error('Instagram API error');
      const data = await res.json();
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      return data.data.map((p: any): PostMetrics => {
        const likes = p.like_count ?? 0;
        const comments = p.comments_count ?? 0;
        return {
          id: p.id,
          platform: 'instagram',
          publishedAt: p.timestamp?.split('T')[0] ?? '',
          title: p.caption?.slice(0, 60) ?? p.media_type,
          views: 0,
          likes,
          comments,
          shares: 0,
          engagementRate: 0,
          estimatedRevenue: 0,
          revenuePerView: 0,
        };
      });
    } catch {
      return this.mock.fetchPostMetrics(limit);
    }
  }
}
