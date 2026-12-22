import type { BlogPost } from './blogTypes';
import { POSTS_PART_1 } from './postsPart1';
import { POSTS_PART_2 } from './postsPart2';

export type { BlogPost, BlogSection, BlogTable } from './blogTypes';

export const BLOG_POSTS: BlogPost[] = [...POSTS_PART_1, ...POSTS_PART_2];

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((post) => post.slug === slug);
}

export function getRelatedPosts(post: BlogPost): BlogPost[] {
  return post.relatedSlugs
    .map((slug) => getBlogPostBySlug(slug))
    .filter((item): item is BlogPost => Boolean(item));
}
