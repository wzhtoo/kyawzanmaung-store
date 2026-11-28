import { z } from 'zod';
import { roles } from './permissions.js';
import { artworkCategories } from './config.js';

export const categorySchema = z.enum(artworkCategories);
const safeImageUrl = z
  .string()
  .url()
  .max(2048)
  .refine((value) => value.startsWith('https://'), 'Use an HTTPS image URL.');
export const artworkInputSchema = z.object({
  title: z.string().trim().min(2).max(120),
  category: categorySchema,
  medium: z.string().trim().min(2).max(120),
  description: z.string().trim().min(1).max(2000),
  imageUrl: z.union([safeImageUrl, z.literal('')]).default(''),
  reference: z.string().max(40).optional(),
  featured: z.boolean().default(false),
  sortOrder: z.number().int().min(0).max(10000).default(0),
});
export const artworkSchema = artworkInputSchema.extend({ id: z.string().uuid() });
export const postSchema = z.object({
  id: z.string().uuid(),
  title: z.string(),
  excerpt: z.string(),
  artworkIds: z.array(z.string().uuid()).min(1),
  sortOrder: z.number().int(),
});
export const catalogSchema = z.object({
  artworks: z.array(artworkSchema),
  posts: z.array(postSchema),
  mode: z.enum(['demo', 'live']),
});
export const newsletterSchema = z.object({
  email: z.string().trim().toLowerCase().email().max(254),
  consent: z.literal(true),
  website: z.string().max(0).default(''),
});
export const contactSchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().toLowerCase().email().max(254),
  message: z.string().trim().min(10).max(4000),
  artworkId: z.string().uuid().optional(),
  website: z.string().max(0).default(''),
});
export const profileSchema = z.object({
  id: z.string().uuid(),
  email: z.string().email(),
  role: z.enum(roles),
});
export const dashboardSchema = z.object({
  artworks: z.number(),
  subscribers: z.number(),
  enquiries: z.number(),
});
export const apiErrorSchema = z.object({
  error: z.object({
    code: z.string(),
    message: z.string(),
    fields: z.record(z.string(), z.array(z.string())).optional(),
  }),
});
export const successSchema = z.object({ message: z.string() });

export type Artwork = z.infer<typeof artworkSchema>;
export type ArtworkInput = z.infer<typeof artworkInputSchema>;
export type BlogPost = z.infer<typeof postSchema>;
export type Catalog = z.infer<typeof catalogSchema>;
export type NewsletterInput = z.infer<typeof newsletterSchema>;
export type ContactInput = z.infer<typeof contactSchema>;
export type Profile = z.infer<typeof profileSchema>;
export type Dashboard = z.infer<typeof dashboardSchema>;
