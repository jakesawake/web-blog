import type { PostPreview } from "../types/blog";
import {
  PLACEHOLDER_IMAGE,
  TAGS_UNAVAILABLE_FALLBACK,
  READING_TIME_FALLBACK,
} from "../constants";
import AuthorBadge from "./AuthorBadge";
import { formatDate, formatReadingTime } from "../utils/format";
import { Link } from "react-router";

type PostCardProps = {
  post: PostPreview;
};

export default function PostCard({ post }: PostCardProps) {
  return (
    <div className="group relative my-5 flex flex-col gap-4 md:flex-row">
      <img
        className="h-70 w-full rounded-2xl object-cover md:w-1/3"
        src={post.coverImage || PLACEHOLDER_IMAGE}
        alt={`${post.title} image`}
      />
      <div className="flex flex-col gap-4">
        <h2 className="text-xl font-bold">
          <Link
            to={`/posts/${post.slug}`}
            className="outline-hidden group-hover:text-accent after:absolute after:-inset-3 after:rounded-2xl after:border-2 after:border-transparent focus-visible:after:border-accent"
          >
            {post.title}
          </Link>
        </h2>
        <p>{post.summary}</p>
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
