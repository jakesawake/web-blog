import { posts } from "./data/posts.ts";
import PostList from "./components/PostList.tsx";
import Layout from "./components/Layout.tsx";
import headshot from "./assets/XBASE-headshot.png";
function App() {
  return (
    <Layout>
      <img
        alt="picture of Jake"
        src={headshot}
        className="size-36 rounded-full object-cover"
      />
      <section className="mt-5">
        <h1 className="text-xl font-bold">Hey! I'm Jake Canlas</h1>
        <p className="mt-5">
          I'm an aspiring software engineer that's passionate about web
          development, Neovim, Keyboards and more!
        </p>
      </section>
      <h2 className="mt-5 text-2xl font-bold underline">Blog Posts</h2>
      <PostList posts={posts} />
    </Layout>
  );
}

export default App;
