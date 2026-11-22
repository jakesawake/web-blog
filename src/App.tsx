import { posts } from "./data/posts.ts";
function App() {
  return (
    <div>
      <h1 className="flex flex-col font-bold">Web Blog app</h1>
      <ul>
        {posts.map((post) => {
          return <li key={post.id}>{post.title}</li>;
        })}
      </ul>
    </div>
  );
}

export default App;
