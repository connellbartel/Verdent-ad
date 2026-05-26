import type { IPlatformAdapter } from '../AdapterInterface';
import type { Platform, FollowerSnapshot, PostMetrics } from '../../types/metrics';

const PLATFORM_SEEDS: Record<Platform, { base: number; growth: number; rpm: number }> = {
  instagram: { base: 128400, growth: 1.8, rpm: 2.4 },
  youtube:   { base: 342000, growth: 2.5, rpm: 4.8 },
  tiktok:    { base: 520000, growth: 5.2, rpm: 1.2 },
  twitter:   { base: 87300,  growth: 0.9, rpm: 0.8 },
};

const POST_TITLES: Record<Platform, string[]> = {
  instagram: ['Reel: Morning Routine', 'Carousel: 5 Tips', 'Story Highlight', 'Product Review', 'Behind the Scenes', 'Travel Vlog Snippet', 'Recipe Reel', 'Workout Motivation'],
  youtube:   ['Full Day of Eating', 'My Setup Tour 2025', 'Q&A Session', 'Tech Unboxing', 'Tutorial: How To', 'Vlog: NYC Trip', 'Collab with Creator', 'Monthly Faves'],
  tiktok:    ['Trending Sound Duet', 'Get Ready With Me', 'Life Hack #247', 'Comedy Sketch', 'Day in My Life', 'Recipe in 60s', 'POV Skit', 'Dance Challenge'],
  twitter:   ['Thread: Industry Insights', 'Hot Take + Poll', 'News Commentary', 'Meme Repost', 'Personal Update', 'Advice Thread', 'AMA Highlights', 'Launch Announcement'],
};

function seeded(seed: number, min: number, max: number): number {
  const x = Math.sin(seed) * 10000;
  return Math.floor((x - Math.floor(x)) * (max - min + 1)) + min;
}

export class MockAdapter implements IPlatformAdapter {
  constructor(public platform: Platform) {}

  isConfigured(): boolean { return false; }

  async fetchFollowerHistory(days: number): Promise<FollowerSnapshot[]> {
    const { base, growth } = PLATFORM_SEEDS[this.platform];
    const history: FollowerSnapshot[] = [];
    let current = base;

    for (let i = days; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      const noise = seeded(i * 13 + this.platform.charCodeAt(0), -200, 800);
      const dailyDelta = Math.floor((current * growth) / 100 / 30) + noise;
      current += dailyDelta;
      history.push({
        date: date.toISOString().split('T')[0],
        count: current,
        delta: dailyDelta,
      });
    }
    return history;
  }

  async fetchPostMetrics(limit: number): Promise<PostMetrics[]> {
    const { base, rpm } = PLATFORM_SEEDS[this.platform];
    const titles = POST_TITLES[this.platform];
    const posts: PostMetrics[] = [];

    for (let i = 0; i < limit; i++) {
      const seed = i * 37 + this.platform.charCodeAt(0);
      const views = seeded(seed, 5000, 180000);
      const likes = seeded(seed + 1, Math.floor(views * 0.02), Math.floor(views * 0.12));
      const comments = seeded(seed + 2, Math.floor(likes * 0.05), Math.floor(likes * 0.3));
      const shares = seeded(seed + 3, Math.floor(likes * 0.03), Math.floor(likes * 0.2));
      const engagementRate = parseFloat((((likes + comments + shares) / base) * 100).toFixed(2));
      const estimatedRevenue = parseFloat((views * rpm / 1000).toFixed(2));

      const pubDate = new Date();
      pubDate.setDate(pubDate.getDate() - i * 3);

      posts.push({
        id: `${this.platform}-mock-${i}`,
        platform: this.platform,
        publishedAt: pubDate.toISOString().split('T')[0],
        title: titles[i % titles.length],
        views,
        likes,
        comments,
        shares,
        engagementRate,
        estimatedRevenue,
        revenuePerView: parseFloat((estimatedRevenue / views).toFixed(6)),
      });
    }
    return posts;
  }
}
