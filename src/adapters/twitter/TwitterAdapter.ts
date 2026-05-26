import type { IPlatformAdapter } from '../AdapterInterface';
import type { FollowerSnapshot, PostMetrics } from '../../types/metrics';
import { MockAdapter } from '../mock/MockAdapter';

export class TwitterAdapter implements IPlatformAdapter {
  platform = 'twitter' as const;
  private token: string | undefined;
  private mock = new MockAdapter('twitter');

  constructor() {
    this.token = import.meta.env.VITE_TW_TOKEN as string | undefined;
  }

  isConfigured(): boolean { return !!this.token; }

  async fetchFollowerHistory(days: number): Promise<FollowerSnapshot[]> {
    if (!this.isConfigured()) return this.mock.fetchFollowerHistory(days);
    return this.mock.fetchFollowerHistory(days);
  }

  async fetchPostMetrics(limit: number): Promise<PostMetrics[]> {
    if (!this.isConfigured()) return this.mock.fetchPostMetrics(limit);
    return this.mock.fetchPostMetrics(limit);
  }
}
