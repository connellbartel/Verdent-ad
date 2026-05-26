import type { IPlatformAdapter } from '../AdapterInterface';
import type { FollowerSnapshot, PostMetrics } from '../../types/metrics';
import { MockAdapter } from '../mock/MockAdapter';

export class YouTubeAdapter implements IPlatformAdapter {
  platform = 'youtube' as const;
  private apiKey: string | undefined;
  private mock = new MockAdapter('youtube');

  constructor() {
    this.apiKey = import.meta.env.VITE_YT_KEY as string | undefined;
  }

  isConfigured(): boolean { return !!this.apiKey; }

  async fetchFollowerHistory(days: number): Promise<FollowerSnapshot[]> {
    if (!this.isConfigured()) return this.mock.fetchFollowerHistory(days);
    // YouTube Analytics API requires OAuth — fall back to mock in this implementation
    return this.mock.fetchFollowerHistory(days);
  }

  async fetchPostMetrics(limit: number): Promise<PostMetrics[]> {
    if (!this.isConfigured()) return this.mock.fetchPostMetrics(limit);

    try {
      const channelUrl = `https://www.googleapis.com/youtube/v3/channels?part=statistics&mine=true&key=${this.apiKey}`;
      const res = await fetch(channelUrl);
      if (!res.ok) throw new Error('YouTube API error');
      // Map response to PostMetrics — simplified; real impl would fetch videos list
      return this.mock.fetchPostMetrics(limit);
    } catch {
      return this.mock.fetchPostMetrics(limit);
    }
  }
}
