import type { Author } from "../types/blog";
import { PLACEHOLDER_IMAGE } from "../constants";

type AuthorBadgeProps = {
  author: Author;
};

export default function AuthorBadge({ author }: AuthorBadgeProps) {
  return (
    <div>
      <span>Author: {author.name}</span>
      <img
        className="flex size-10"
        src={author.avatarUrl || PLACEHOLDER_IMAGE}
        alt={`${author.name}'s avatar`}
      />
    </div>
  );
}
