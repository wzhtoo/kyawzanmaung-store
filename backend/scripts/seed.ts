import 'dotenv/config';
import { createClient } from '@supabase/supabase-js';
import { sampleArtworks, samplePosts } from '@kzm/shared';

if (!process.env.SUPABASE_URL || !process.env.SUPABASE_SECRET_KEY)
  throw new Error('Configure the backend Supabase environment first.');
const client = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SECRET_KEY, {
  auth: { persistSession: false, autoRefreshToken: false },
});
// Insert-only: rerunning never overwrites edits made in the CMS.
for (const [table, rows] of [
  ['artworks', sampleArtworks],
  ['posts', samplePosts],
] as const) {
  const { error } = await client
    .from(table)
    .upsert(rows, { onConflict: 'id', ignoreDuplicates: true });
  if (error) throw new Error(`Could not seed ${table}: ${error.message}`);
  console.log(`Seeded ${table}.`);
}
