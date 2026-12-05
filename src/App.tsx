import { posts, uniqueTags } from "./data/posts.ts";
import PostList from "./components/PostList.tsx";
import Layout from "./components/Layout.tsx";
import TagFilter from "./components/TagFilter.tsx";
import headshot from "./assets/XBASE-headshot.png";
import SearchBox from "./components/SearchBox.tsx";
import { useState } from "react";

function App() {
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [searchString, setSearchString] = useState("");

  const filteredPosts = posts.filter((post) =>
    selectedTags.every((tag) => post.tags?.includes(tag)),
  );

  function toggleTag(tag: string) {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag],
    );
  }

  console.log(searchString);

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
      <div className="my-5 flex flex-col gap-4">
        <SearchBox
          query={searchString}
          onQueryChange={setSearchString}
          placeholder="Search for posts here!"
        />
        <TagFilter
          tags={uniqueTags}
          selectedTags={selectedTags}
          onTagToggle={toggleTag}
          onClear={() => setSelectedTags([])}
        />
      </div>
      <PostList posts={filteredPosts} />
    </Layout>
  );
}

export default App;
