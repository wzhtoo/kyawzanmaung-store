import {
  apiErrorSchema,
  artworkSchema,
  catalogSchema,
  dashboardSchema,
  profileSchema,
  siteConfig,
  successSchema,
  type ArtworkInput,
  type ContactInput,
  type NewsletterInput,
} from '@kzm/shared';
import type { z } from 'zod';

const baseUrl = (import.meta.env.VITE_API_BASE_URL || siteConfig.apiPrefix).replace(/\/$/, '');

// Promise timeout works on the browser target without requiring AbortController.
async function fetchWithTimeout(url: string, options: RequestInit): Promise<Response> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    return await Promise.race([
      fetch(url, options),
      new Promise<never>((_resolve, reject) => {
        timer = setTimeout(() => reject(new Error('Request timed out.')), 30_000);
      }),
    ]);
  } finally {
    clearTimeout(timer);
  }
}

export class ApiError extends Error {
  constructor(
    message: string,
    public status: number,
    public fields: Record<string, string[]> = {},
  ) {
    super(message);
  }
}

async function request<T>(
  path: string,
  schema: z.ZodType<T>,
  options: RequestInit = {},
): Promise<T> {
  let response: Response;
  try {
    response = await fetchWithTimeout(`${baseUrl}${path}`, {
      ...options,
      headers: {
        ...(options.body ? { 'Content-Type': 'application/json' } : {}),
        ...options.headers,
      },
    });
  } catch {
    throw new ApiError('Could not reach the workshop. Check your connection and try again.', 0);
  }
  const data: unknown = await response.json().catch(() => null);
  if (!response.ok) {
    const parsed = apiErrorSchema.safeParse(data);
    throw new ApiError(
      parsed.success
        ? parsed.data.error.message
        : 'The request could not be completed. Please try again.',
      response.status,
      parsed.success ? parsed.data.error.fields : undefined,
    );
  }
  const parsed = schema.safeParse(data);
  if (!parsed.success)
    throw new ApiError(
      'The workshop returned an unexpected response. Please try again later.',
      502,
    );
  return parsed.data;
}

const post = (body: unknown): RequestInit => ({ method: 'POST', body: JSON.stringify(body) });
const authorized = (token: string) => ({ Authorization: `Bearer ${token}` });

export const api = {
  catalog: () => request('/catalog', catalogSchema, { cache: 'no-store' }),
  subscribe: (input: NewsletterInput) => request('/newsletter', successSchema, post(input)),
  contact: (input: ContactInput) => request('/contact', successSchema, post(input)),
  me: (token: string) => request('/admin/me', profileSchema, { headers: authorized(token) }),
  dashboard: (token: string) =>
    request('/admin/dashboard', dashboardSchema, { headers: authorized(token) }),
  saveArtwork: (token: string, input: ArtworkInput, id?: string) =>
    request(`/admin/artworks${id ? `/${id}` : ''}`, artworkSchema, {
      method: id ? 'PUT' : 'POST',
      headers: authorized(token),
      body: JSON.stringify(input),
    }),
};

export async function signIn(email: string, password: string): Promise<string> {
  const url = import.meta.env.VITE_SUPABASE_URL as string | undefined;
  const key = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY as string | undefined;
  if (!url || !key) throw new Error('Workshop sign-in has not been configured.');
  const response = await fetchWithTimeout(
    `${url.replace(/\/$/, '')}/auth/v1/token?grant_type=password`,
    {
      method: 'POST',
      headers: { apikey: key, 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    },
  );
  const data = (await response.json()) as { access_token?: string };
  if (!response.ok || !data.access_token)
    throw new Error('Sign-in failed. Check your email and password.');
  return data.access_token;
}
