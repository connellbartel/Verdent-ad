import type { Platform, FollowerSnapshot, PostMetrics } from '../types/metrics';

export interface IPlatformAdapter {
  platform: Platform;
  isConfigured(): boolean;
  fetchFollowerHistory(days: number): Promise<FollowerSnapshot[]>;
  fetchPostMetrics(limit: number): Promise<PostMetrics[]>;
}
