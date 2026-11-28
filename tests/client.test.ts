import { afterEach, describe, expect, it, vi } from 'vitest';
import { sampleArtworks, samplePosts } from '@kzm/shared';
import { api } from '../frontend/src/api';

afterEach(() => {
  vi.unstubAllGlobals();
  vi.useRealTimers();
});

describe('API client failure handling', () => {
  it('times out a stalled connection rather than leaving the UI pending forever', async () => {
    vi.useFakeTimers();
    vi.stubGlobal(
      'fetch',
      vi.fn(() => new Promise(() => {})),
    );
    const result = expect(api.catalog()).rejects.toThrow('Could not reach the workshop');
    await vi.advanceTimersByTimeAsync(30_001);
    await result;
  });

  it('rejects a malformed successful payload instead of showing broken data', async () => {
    vi.stubGlobal(
      'fetch',
      vi
        .fn()
        .mockResolvedValue(new Response(JSON.stringify({ artworks: 'invalid' }), { status: 200 })),
    );
    await expect(api.catalog()).rejects.toThrow('unexpected response');
  });

  it('parses a valid catalog and preserves structured server errors', async () => {
    const fetch = vi
      .fn()
      .mockResolvedValueOnce(
        new Response(
          JSON.stringify({ artworks: sampleArtworks, posts: samplePosts, mode: 'live' }),
        ),
      )
      .mockResolvedValueOnce(
        new Response(
          JSON.stringify({
            error: { code: 'NOT_CONFIGURED', message: 'Not accepting submissions yet.' },
          }),
          { status: 503 },
        ),
      );
    vi.stubGlobal('fetch', fetch);
    expect((await api.catalog()).mode).toBe('live');
    await expect(
      api.subscribe({ email: 'art@example.com', consent: true, website: '' }),
    ).rejects.toThrow('Not accepting submissions yet.');
  });
});
