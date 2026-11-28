import { posts } from "./data/posts.ts";
import PostList from "./components/PostList.tsx";
function App() {
  return (
    <div className="flex flex-col gap-10">
      <h1 className="flex flex-col font-bold">Web Blog app</h1>
      <PostList posts={posts} />
    </div>
  );
}

export default App;
