import type { Post } from "../types/blog";
import {
  PLACEHOLDER_IMAGE,
  READING_TIME_FALLBACK,
  TAGS_UNAVAILABLE_FALLBACK,
} from "../constants";
import AuthorBadge from "./AuthorBadge";
import { formatDate, formatReadingTime } from "../utils/format";

type PostCardProps = {
  post: Post;
};

export default function PostCard({ post }: PostCardProps) {
  return (
    <div className="my-5 flex flex-col gap-4 md:flex-row">
      <img
        className="h-70 w-full rounded-2xl object-cover md:w-1/3"
        src={post.coverImage || PLACEHOLDER_IMAGE}
        alt={`${post.title} image`}
      />
      <div className="flex flex-col gap-4">
        <h2 className="text-xl font-bold">{post.title}</h2>
        <p>{post.body}</p>
        <time dateTime={post.date}>Published: {formatDate(post.date)}</time>
        <div>
          <em>Tags: </em>
          {post.tags?.join(", ") || TAGS_UNAVAILABLE_FALLBACK}
        </div>
        <p>
          Reading time:{" "}
          {post.readingTime != null
            ? formatReadingTime(post.readingTime)
            : READING_TIME_FALLBACK}
        </p>
        <AuthorBadge author={post.author} />
      </div>
    </div>
  );
}
