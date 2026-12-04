/** Shape of one entry in src/generated/posts.ts (written by scripts/posts.mjs). */
export type PostMeta = {
  slug: string;
  title: string;
  summary: string;
  /** ISO date, YYYY-MM-DD. */
  date: string;
  updated?: string;
  tags: string[];
  draft: boolean;
  /** Minutes. */
  readingTime: number;
};
