import type { Post } from "../types/blog";
import { PLACEHOLDER_IMAGE } from "../constants";
import AuthorBadge from "./AuthorBadge";

type PostCardProps = {
  post: Post;
};

const READING_TIME_FALLBACK = "Reading time unavailable";

const TAGS_UNAVAILABLE_FALLBACK = "No tags";

function formatReadingTime(totalMin: number): string {
  const hours = Math.floor(totalMin / 60);
  const minutes = totalMin % 60;

  return hours === 0
    ? `${minutes}m`
    : minutes === 0
      ? `${hours}h`
      : `${hours}h ${minutes}m`;
}

export default function PostCard({ post }: PostCardProps) {
  return (
    <div className="flex flex-col gap-4">
      <h2>{post.title}</h2>
      <img
        className="size-24"
        src={post.coverImage || PLACEHOLDER_IMAGE}
        alt={`${post.title} image`}
      />
      <p>{post.body}</p>
      <time dateTime={post.date}>{post.date}</time>
      <div>{post.tags?.join(", ") || TAGS_UNAVAILABLE_FALLBACK}</div>
      <p>
        {post.readingTime != null
          ? formatReadingTime(post.readingTime)
          : READING_TIME_FALLBACK}
      </p>
      <AuthorBadge author={post.author} />
    </div>
  );
}
