import type { Author } from "../types/blog";
import { PLACEHOLDER_IMAGE } from "../constants";

type AuthorBadgeProps = {
  author: Author;
};

export default function AuthorBadge({ author }: AuthorBadgeProps) {
  return (
    <div className="flex items-center gap-2">
      <span>Author: {author.name}</span>
      <img
        className="size-8 rounded-2xl object-cover"
        src={author.avatarUrl || PLACEHOLDER_IMAGE}
        alt={`${author.name}'s avatar`}
      />
    </div>
  );
}
