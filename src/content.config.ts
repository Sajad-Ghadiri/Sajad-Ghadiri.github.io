import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const link = z.object({ label: z.string(), url: z.string() });

export const PROJECT_CATEGORIES = [
  'Robotics',
  'Control',
  'Machine Learning',
  'Industrial Automation',
  'Embedded & IoT',
  'Other',
] as const;

/** Projects: one Markdown file per project in src/content/projects/. */
const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      /** One line shown on cards. Lead with the result, not the task. */
      summary: z.string(),
      date: z.coerce.date(),
      period: z.string().optional(),
      context: z.string().optional(), // e.g. "B.Sc. thesis", "Course: Modern Control"
      category: z.enum(PROJECT_CATEGORIES),
      tags: z.array(z.string()).default([]),
      cover: image().optional(),
      coverAlt: z.string().optional(),
      gallery: z.array(z.object({ src: image(), alt: z.string() })).default([]),
      links: z.array(link).default([]),
      featured: z.boolean().default(false),
      order: z.number().default(100),
      draft: z.boolean().default(false),
    }),
});

/**
 * Posts: short write-ups. Strategy: every LinkedIn post that deserves more
 * depth gets a post here, and the LinkedIn post links back to it.
 */
const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      summary: z.string(),
      date: z.coerce.date(),
      tags: z.array(z.string()).default([]),
      cover: image().optional(),
      coverAlt: z.string().optional(),
      linkedin: z.string().url().optional(), // URL of the matching LinkedIn post
      draft: z.boolean().default(false),
    }),
});

export const collections = { projects, posts };
