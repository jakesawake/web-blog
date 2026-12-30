import type { Author, Post } from "../types/blog";

function isAuthor(value: unknown): value is Author {
  if (typeof value !== "object" || value === null) {
    return false;
  }
  return (
    "name" in value &&
    typeof value.name === "string" &&
    (!("avatarUrl" in value) || typeof value.avatarUrl === "string")
  );
}

export function isPost(value: unknown): value is Post {
  if (typeof value !== "object" || value === null) {
    return false;
  }
  return (
    "id" in value &&
    typeof value.id === "number" &&
    "title" in value &&
    typeof value.title === "string" &&
    (!("coverImage" in value) || typeof value.coverImage === "string") &&
    "summary" in value &&
    typeof value.summary === "string" &&
    "date" in value &&
    typeof value.date === "string" &&
    (!("tags" in value) ||
      (Array.isArray(value.tags) &&
        value.tags.every((tag) => typeof tag === "string"))) &&
    (!("readingTime" in value) || typeof value.readingTime === "number") &&
    "author" in value &&
    isAuthor(value.author) &&
    "slug" in value &&
    typeof value.slug === "string"
  );
}
