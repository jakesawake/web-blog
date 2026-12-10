import { useParams } from "react-router";
import { posts } from "../data/posts";
import NotFound from "./NotFound";

export default function PostPage() {
  const { postSlug } = useParams();

  const post = posts.find((p) => p.slug === postSlug);

  if (!post) {
    return <NotFound />;
  }
  return <div>{post.title}</div>;
}
