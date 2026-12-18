import { useParams } from "react-router";
import { posts } from "../data/posts";
import {
  PLACEHOLDER_IMAGE,
  READING_TIME_FALLBACK,
  TAGS_UNAVAILABLE_FALLBACK,
} from "../constants";
import AuthorBadge from "../components/AuthorBadge";
import NotFound from "./NotFound";
import { formatReadingTime, formatDate } from "../utils/format";
import MarkdownContent from "../components/MarkdownContent";

const mdFiles = import.meta.glob<string>("../content/*.md", {
  eager: true,
  query: "?raw",
  import: "default",
});

export default function PostPage() {
  const { postSlug } = useParams();

  const post = posts.find((p) => p.slug === postSlug);

  if (!post) {
    return <NotFound />;
  }

  const postKey = `../content/${post.slug}.md`;

  const postMd: string | undefined = mdFiles[postKey];

  return (
    <article className="flex flex-col gap-5">
      <img
        src={post.coverImage || PLACEHOLDER_IMAGE}
        className="h-auto w-125 rounded-2xl object-cover"
        alt={`${post.title} image`}
      />
      <div>
        <em>Tags: </em>
        {post.tags?.join(", ") || TAGS_UNAVAILABLE_FALLBACK}
      </div>
      <h1 className="w-fit border-b-2 border-divider pb-2 text-3xl">
        {post.title}
      </h1>
      <div className="flex flex-wrap items-center gap-2">
        <AuthorBadge author={post.author} />
        <span aria-hidden="true">{"\u00B7"}</span>
        <time dateTime={post.date}>Published: {formatDate(post.date)}</time>
        <span aria-hidden="true">{"\u00B7"}</span>
        <span>
          Reading time:{" "}
          {post.readingTime != null
            ? formatReadingTime(post.readingTime)
            : READING_TIME_FALLBACK}
        </span>
      </div>
      {postMd ? (
        <MarkdownContent content={postMd} />
      ) : (
        <p>Unable to load post content</p>
      )}
    </article>
  );
}
