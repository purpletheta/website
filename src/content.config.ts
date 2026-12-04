// Import helpers from Astro to define content collections and validate fields
import { defineCollection, z } from 'astro:content';
// Import the glob loader so Astro can automatically scan folders for .md files
import { glob } from 'astro/loaders';

// ==========================================================================
// 1. BLOG COLLECTION (Enhanced with Categories, Author, Short Video & Tags)
// ==========================================================================
const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    // Main article headline & SEO summary
    title: z.string(),
    description: z.string(),

    // Consolidated topic categories (keeps 'Mathematics' so existing posts keep working)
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

    // Publication & optional update dates (Format: YYYY-MM-DD)
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),

    // Author details (defaults automatically to PurpleTheta so you don't have to type it)
    author: z.string().default('PurpleTheta'),
    authorImage: z.string().default('/images/authors/purpletheta.png'),

    // Optional cover image (e.g. "/images/blog/mars/cover.jpg") & description for accessibility
    heroImage: z.string().optional(),
    heroAlt: z.string().optional(),

    // Optional YouTube short/video URL shown near the top of the article
    youtubeUrl: z.string().optional(),

    // Optional keywords & draft toggle
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

// ==========================================================================
// 2. BOOKS COLLECTION (Unchanged)
// ==========================================================================
const books = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/books' }),
  schema: z.object({
    title: z.string(),                        // Book title
    description: z.string(),                  // Short summary shown on cards & SEO

    // Main section on the /books/ page (e.g., "Math Education", "Story Books", "Facts Books", "Coloring Books")
    category: z.string().default('Math Education'),

    // Small tag above the title (e.g., "Class 8 Mathematics", "Ages 7–11 · Illustrated Story")
    label: z.string(),

    // Path to the main cover image inside public/images/books/<book-folder>/
    cover: z.string().optional(),

    // List of interior page images for the Amazon-style thumbnail viewer
    gallery: z.array(z.string()).default([]),

    // Optional Purchase / Read Links (Only buttons with links filled in will appear)
    amazonUrl: z.string().optional(),
    googlePlayUrl: z.string().optional(),
    websiteUrl: z.string().optional(),
    websiteLabel: z.string().default('Read on PurpleTheta'),

    // Compact "At a Glance" book details (shown just below the book intro)
    readingAge: z.string().optional(),        // e.g., "7 - 11 years"
    pages: z.union([z.string(), z.number()]).optional(), // e.g., "42" or "42 pages"
    format: z.string().optional(),            // e.g., "Ebook & Paperback"
    language: z.string().optional(),          // e.g., "English"
    dimensions: z.string().optional(),        // e.g., "6 x 9 inches"
    publishDate: z.string().optional(),       // e.g., "October 2026"

    order: z.number().default(1),             // Controls display order within a category (1, 2, 3...)
    draft: z.boolean().default(false),        // Set to true to hide an unfinished book
  }),
});

// ==========================================================================
// 3. VIDEOS / CHAPTER PLAYLISTS COLLECTION
// ==========================================================================
const videos = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/videos' }),
  schema: z.object({
    title: z.string(),                        // Playlist or video title
    description: z.string(),                  // Short 1–2 sentence summary
    youtubeUrl: z.string(),                   // Full YouTube playlist or video URL
    cover: z.string().optional(),             // Optional custom image path, e.g. "/images/videos/class-8-cubes.jpg"
    classLevel: z.enum(['Class 8', 'Class 9', 'Class 10']),
    chapter: z.string(),                      // e.g., "Squares and Square Roots"
    pubDate: z.coerce.date().default(() => new Date('2026-11-01')),
    order: z.number().default(1),             // Controls display order (1, 2, 3...)
    draft: z.boolean().default(false),        // Set to true to hide while preparing
  }),
});

export const collections = { blog, books, videos };
