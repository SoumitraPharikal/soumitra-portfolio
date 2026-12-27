import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const research = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/research' }),
  schema: z.object({
    title: z.string(),
    period: z.string(),
    institution: z.string(),
    location: z.string().optional(),
    supervisor: z.string().optional(),
    supervisorLabel: z.string().default('Guide'),
    role: z.string(),
    summary: z.string(),
    highlights: z.array(z.string()).default([]),
    repoUrl: z.string().optional(),
    order: z.number(),
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    codeName: z.string(),
    subtitle: z.string(),
    period: z.string(),
    category: z.string(),
    primaryLanguage: z.string(),
    techStack: z.array(z.string()),
    summary: z.string().optional(),
    highlights: z.array(z.string()).optional(),
    leadMetrics: z.string().optional(),
    featured: z.boolean().default(false),
    repoUrl: z.string().optional(),
    demoUrl: z.string().optional(),
    docsUrl: z.string().optional(),
    order: z.number(),
  }),
});

const writing = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/writing' }),
  schema: z.object({
    title: z.string(),
    courseCode: z.string(),
    subject: z.string(),
    date: z.string(),
    typesetEngine: z.string(),
    pdfPath: z.string().optional(),
    pageCount: z.number().optional(),
    status: z.enum(['available', 'in-preparation']).default('in-preparation'),
    topicsCovered: z.array(z.string()),
    featured: z.boolean().default(false),
    order: z.number(),
  }),
});

export const collections = {
  research,
  projects,
  writing,
};
