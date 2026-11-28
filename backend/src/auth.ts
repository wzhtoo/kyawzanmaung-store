import { profileSchema, type Profile } from '@kzm/shared';
import type { SupabaseClient } from '@supabase/supabase-js';
import { HttpError } from './errors.js';

export type VerifyToken = (token: string) => Promise<Profile>;

export function createTokenVerifier(client: SupabaseClient): VerifyToken {
  return async (token) => {
    const { data, error } = await client.auth.getUser(token);
    if (error || !data.user?.email)
      throw new HttpError(401, 'UNAUTHORIZED', 'Please sign in again.');
    const profile = await client
      .from('profiles')
      .select('role')
      .eq('id', data.user.id)
      .maybeSingle();
    if (profile.error)
      throw new HttpError(503, 'AUTH_UNAVAILABLE', 'Sign-in is temporarily unavailable.');
    return profileSchema.parse({
      id: data.user.id,
      email: data.user.email,
      role: profile.data?.role ?? 'visitor',
    });
  };
}
