import type { IPlatformAdapter } from '../AdapterInterface';
import type { FollowerSnapshot, PostMetrics } from '../../types/metrics';
import { MockAdapter } from '../mock/MockAdapter';

// TikTok has no public creator data API — always uses mock
export class TikTokAdapter implements IPlatformAdapter {
  platform = 'tiktok' as const;
  private mock = new MockAdapter('tiktok');
  isConfigured(): boolean { return false; }
  fetchFollowerHistory(days: number): Promise<FollowerSnapshot[]> { return this.mock.fetchFollowerHistory(days); }
  fetchPostMetrics(limit: number): Promise<PostMetrics[]> { return this.mock.fetchPostMetrics(limit); }
}
