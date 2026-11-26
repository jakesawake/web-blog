import { posts } from "./data/posts.ts";
import PostCard from "./components/PostCard.tsx";
function App() {
  return (
    <div className="flex flex-col gap-10">
      <h1 className="flex flex-col font-bold">Web Blog app</h1>
      <ul className="flex flex-col gap-10">
        {posts.map((post) => {
          return (
            <li key={post.id}>
              <PostCard post={post} />
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default App;
