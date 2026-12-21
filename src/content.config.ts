// Import helpers from Astro to define content collections and validate fields
import { defineCollection, z } from 'astro:content';
// Import the glob loader so Astro can automatically scan folders for .md files
import { glob } from 'astro/loaders';

// ==========================================================================
// 1. BLOG COLLECTION (Unchanged)
// ==========================================================================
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
    // Author details (defaults automatically so existing posts don't break)
    author: z.string().default('PurpleTheta'),
    authorRole: z.string().optional(), // e.g., "Educator" or "Author"
    authorImage: z.string().default('/images/authors/purpletheta.png'),
    heroImage: z.string().optional(),
    heroAlt: z.string().optional(),
    youtubeUrl: z.string().optional(),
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

// ==========================================================================
// 3. VIDEOS / CHAPTER PLAYLISTS COLLECTION (Unchanged)
// ==========================================================================
const videos = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/videos' }),
  schema: z.object({
    title: z.string(),                                    // Playlist or video title
    description: z.string(),                              // Short 1–2 sentence summary (or 1 sentence for topics)
    youtubeUrl: z.string(),                               // Full YouTube playlist or video URL
    cover: z.string().optional(),                         // Optional custom image path, e.g. "/images/videos/..."
    itemType: z.enum(['playlist', 'video']).default('playlist'), // Clear marking: playlist vs individual topic video
    classLevel: z.enum(['Class 8', 'Class 9', 'Class 10']),
    chapter: z.string(),                                  // e.g., "Cubes and Cube Roots"
    topic: z.string().optional(),                         // Optional: required for individual topic videos
    chapterSlug: z.string().optional(),                   // Optional override if URL differs from chapter name
    topicSlug: z.string().optional(),                     // Optional override if URL differs from topic name
    mathUrl: z.string().optional(),                       // Optional Math Chapter/Topic link, e.g. "/math/class-8/..."
    blogUrl: z.string().optional(),                       // Optional related blog link, e.g. "/blogs/..."
    pubDate: z.coerce.date().default(() => new Date('2026-11-01')),
    order: z.number().default(1),                         // Tie-breaker for same pubDate
    draft: z.boolean().default(false),                    // Set to true while preparing
  }),
});

// ==========================================================================
// 4. MATH CHAPTERS COLLECTION
// One .md file per chapter inside: src/content/math-chapters/class-8/<chapter-slug>.md
// ==========================================================================
const mathChapters = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/math-chapters' }),
  schema: z.object({
    title: z.string(),                        // e.g., "Squares and Square Roots"
    description: z.string(),                  // Short summary shown on Class page & SEO
    classSlug: z.enum(['class-8', 'class-9', 'class-10']),
    chapterNumber: z.number().default(1),     // Controls chapter ordering (1, 2, 3...)

    // Optional chapter banner, social preview & YouTube video summary
    heroImage: z.string().optional(),
    heroAlt: z.string().optional(),
    cover: z.string().optional(),
    videoCover: z.string().optional(),
    ogImage: z.string().optional(),
    youtubeUrl: z.string().optional(),

    // Optional downloads
    downloadUrl: z.string().optional(),
    downloadLabel: z.string().optional(),

    // Optional related Book & Blog (use the file slug, e.g., "why-square-numbers")
    relatedBookSlug: z.string().optional(),
    ebookUrl: z.string().optional(),          // Optional direct e-book URL
    relatedBlogSlug: z.string().optional(),

    // Optional path to this chapter's quiz JSON inside src/data/quizzes/
    // Example: "class-8/squares-and-square-roots"
    quizFile: z.string().optional(),

    draft: z.boolean().default(false),
  }),
});

// ==========================================================================
// 5. MATH TOPICS COLLECTION
// One .md file per topic inside: src/content/math-topics/class-8/<chapter-slug>/<topic-slug>.md
// ==========================================================================
const mathTopics = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/math-topics' }),
  schema: z.object({
    title: z.string(),                        // e.g., "What Is a Square Number?"
    description: z.string(),                  // Short summary for cards & SEO
    classSlug: z.enum(['class-8', 'class-9', 'class-10']),
    chapterSlug: z.string(),                  // Must match the chapter file slug, e.g., "squares-and-square-roots"
    topicOrder: z.number().default(1),        // Order inside the chapter (1, 2, 3...)

    // Author & date metadata (defaults to PurpleTheta automatically)
    pubDate: z.coerce.date().default(() => new Date('2026-12-01')),
    author: z.string().default('PurpleTheta'),
    authorImage: z.string().default('/images/authors/purpletheta.png'),

    // Optional banner image (cropped like blog banner) & YouTube lesson link
    heroImage: z.string().optional(),
    heroAlt: z.string().optional(),
    youtubeUrl: z.string().optional(),

    // Key Concepts box shown prominently on the topic page (supports LaTeX!)
    keyConcepts: z.array(z.string()).default([]),

   // Optional Downloadable PDF / Worksheet (e.g., "/downloads/class-8/squares-worksheet.pdf")
    downloadUrl: z.string().optional(),
    downloadLabel: z.string().default('Download Worksheet (PDF)'),
    
    // Optional Related Book & Blog (leave empty if none; inherits chapter book if blank)
    relatedBookSlug: z.string().optional(),
    relatedBlogSlug: z.string().optional(),

    draft: z.boolean().default(false),
  }),
});

export const collections = { blog, books, videos, mathChapters, mathTopics };
