import {
  catalogSchema,
  dashboardSchema,
  sampleArtworks,
  samplePosts,
  type Artwork,
  type ArtworkInput,
  type Catalog,
  type ContactInput,
  type Dashboard,
  type NewsletterInput,
} from '@kzm/shared';
import type { SupabaseClient } from '@supabase/supabase-js';
import { HttpError } from './errors.js';

export interface Repository {
  mode: 'demo' | 'live';
  catalog(): Promise<Catalog>;
  subscribe(input: NewsletterInput): Promise<void>;
  enquire(input: ContactInput): Promise<void>;
  saveArtwork(input: ArtworkInput, id?: string): Promise<Artwork>;
  dashboard(): Promise<Dashboard>;
}

const unavailable = () => {
  throw new HttpError(
    503,
    'NOT_CONFIGURED',
    'The workshop is not accepting online submissions yet. Please try again later.',
  );
};

export function createDemoRepository(): Repository {
  return {
    mode: 'demo',
    catalog: async () => ({ artworks: sampleArtworks, posts: samplePosts, mode: 'demo' }),
    subscribe: async () => unavailable(),
    enquire: async () => unavailable(),
    saveArtwork: async () => unavailable(),
    dashboard: async () => unavailable(),
  };
}

function check(error: { message: string } | null): void {
  if (error)
    throw new HttpError(
      503,
      'DATABASE_UNAVAILABLE',
      'The workshop is temporarily unavailable. Please try again.',
    );
}

export function createSupabaseRepository(client: SupabaseClient): Repository {
  return {
    mode: 'live',
    async catalog() {
      const [artworks, posts] = await Promise.all([
        client.from('artworks').select('*').order('sortOrder').order('id'),
        client.from('posts').select('*').order('sortOrder').order('id'),
      ]);
      check(artworks.error);
      check(posts.error);
      return catalogSchema.parse({ artworks: artworks.data, posts: posts.data, mode: 'live' });
    },
    async subscribe(input) {
      const { error } = await client
        .from('newsletter_subscribers')
        .upsert(
          { email: input.email, consented_at: new Date().toISOString() },
          { onConflict: 'email', ignoreDuplicates: true },
        );
      check(error);
    },
    async enquire({ website: _website, ...input }) {
      const { error } = await client.from('enquiries').insert(input);
      check(error);
    },
    async saveArtwork(input, id) {
      const query = id
        ? client.from('artworks').update(input).eq('id', id)
        : client.from('artworks').insert(input);
      const { data, error } = await query.select().maybeSingle();
      check(error);
      if (!data) throw new HttpError(404, 'NOT_FOUND', 'Artwork was not found.');
      return catalogSchema.shape.artworks.element.parse(data);
    },
    async dashboard() {
      const results = await Promise.all(
        ['artworks', 'newsletter_subscribers', 'enquiries'].map((table) =>
          client.from(table).select('id', { count: 'exact', head: true }),
        ),
      );
      results.forEach((result) => check(result.error));
      return dashboardSchema.parse({
        artworks: results[0]?.count ?? 0,
        subscribers: results[1]?.count ?? 0,
        enquiries: results[2]?.count ?? 0,
      });
    },
  };
}
