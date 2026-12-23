import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const downloadItemSchema = z.object({
  title: z.string(),
  description: z.string().optional(),
  url: z.string(),
  label: z.string().default('Download PDF'),
});

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    category: z
      .enum([
        'Everyday Math & Puzzles',
        'Technology & AI',
        'Money & Economics',
        'Science, Space & Earth',
        'India & Civics',
        'Mathematics',
      ])
      .default('Everyday Math & Puzzles'),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    author: z.string().default('PurpleTheta'),
    authorRole: z.string().optional(),
    authorImage: z.string().default('/images/authors/purpletheta.png'),
    heroImage: z.string().optional(),
    heroAlt: z.string().optional(),
    youtubeUrl: z.string().optional(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

const books = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/books' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    category: z.string().default('Math Education'),
    label: z.string(),
    cover: z.string().optional(),
    gallery: z.array(z.string()).default([]),
    amazonUrl: z.string().optional(),
    googlePlayUrl: z.string().optional(),
    indiaBuyUrl: z.string().optional(),
    websiteUrl: z.string().optional(),
    websiteLabel: z.string().default('Read on PurpleTheta'),
    readingAge: z.string().optional(),
    pages: z.union([z.string(), z.number()]).optional(),
    format: z.string().optional(),
    language: z.string().optional(),
    dimensions: z.string().optional(),
    publishDate: z.string().optional(),
    order: z.number().default(1),
    draft: z.boolean().default(false),
  }),
});

const videos = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/videos' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    youtubeUrl: z.string(),
    cover: z.string().optional(),
    itemType: z.enum(['playlist', 'video']).default('playlist'),
    classLevel: z.enum(['Class 8', 'Class 9', 'Class 10']),
    chapter: z.string(),
    topic: z.string().optional(),
    chapterSlug: z.string().optional(),
    topicSlug: z.string().optional(),
    mathUrl: z.string().optional(),
    blogUrl: z.string().optional(),
    pubDate: z.coerce.date().default(() => new Date('2026-11-01')),
    order: z.number().default(1),
    draft: z.boolean().default(false),
  }),
});

const mathChapters = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/math-chapters' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    classSlug: z.enum(['class-8', 'class-9', 'class-10']),
    chapterNumber: z.number().default(1),

    heroImage: z.string().optional(),
    heroAlt: z.string().optional(),
    cover: z.string().optional(),
    videoCover: z.string().optional(),
    ogImage: z.string().optional(),
    youtubeUrl: z.string().optional(),

    // Supports multiple items + legacy single-file fields
    downloads: z.array(downloadItemSchema).default([]),
    downloadUrl: z.string().optional(),
    downloadLabel: z.string().optional(),

    // Optional flashcards JSON key inside src/data/flashcards/
    flashcardsFile: z.string().optional(),

    relatedBookSlug: z.string().optional(),
    ebookUrl: z.string().optional(),
    relatedBlogSlug: z.string().optional(),

    quizFile: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

const mathTopics = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/math-topics' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    classSlug: z.enum(['class-8', 'class-9', 'class-10']),
    chapterSlug: z.string(),
    topicOrder: z.number().default(1),

    pubDate: z.coerce.date().default(() => new Date('2026-12-01')),
    author: z.string().default('PurpleTheta'),
    authorImage: z.string().default('/images/authors/purpletheta.png'),

    heroImage: z.string().optional(),
    heroAlt: z.string().optional(),
    youtubeUrl: z.string().optional(),

    keyConcepts: z.array(z.string()).default([]),

    // Supports multiple items + legacy single-file fields
    downloads: z.array(downloadItemSchema).default([]),
    downloadUrl: z.string().optional(),
    downloadLabel: z.string().default('Download Worksheet (PDF)'),

    // Optional flashcards JSON key inside src/data/flashcards/
    flashcardsFile: z.string().optional(),

    relatedBookSlug: z.string().optional(),
    relatedBlogSlug: z.string().optional(),
    ebookUrl: z.string().optional(),

    draft: z.boolean().default(false),
  }),
});

// Register all collections so Astro exposes them via getCollection().
export const collections = { blog, books, videos, mathChapters, mathTopics };
