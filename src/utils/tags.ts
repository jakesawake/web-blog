import type { Post } from "../types/blog";

export function getUniqueTags(posts: Post[]): string[] {
  return [...new Set(posts.flatMap((post) => post.tags ?? []))];
}
