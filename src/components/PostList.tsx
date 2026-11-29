import type { Post } from "../types/blog";
import PostCard from "./PostCard";

type PostListProps = {
  posts: Post[];
};

export default function PostList({ posts }: PostListProps) {
  return (
    <ul className="flex flex-col gap-10 divide-y divide-divider">
      {posts.map((post) => {
        return (
          <li key={post.id} className="py-8 first:pt-0 last:pb-0">
            <PostCard post={post} />
          </li>
        );
      })}
    </ul>
  );
}
