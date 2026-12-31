import { useEffect, useState } from "react";
import PostList from "../components/PostList.tsx";
import TagFilter from "../components/TagFilter.tsx";
import headshot from "../assets/XBASE-headshot.png";
import SearchBox from "../components/SearchBox.tsx";
import { toggleItem } from "../utils/array.ts";
import { isPost } from "../utils/blog.ts";
import { getUniqueTags } from "../utils/tags.ts";
import type { Post } from "../types/blog.ts";

export default function HomePage() {
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [searchString, setSearchString] = useState("");
  const [posts, setPosts] = useState<Post[]>([]);

  const cleanSearchString = searchString.toLowerCase().trim();

  const filteredPosts = posts.filter((post) => {
    const matchesTags = selectedTags.every((tag) => post.tags?.includes(tag));
    const matchesSearch =
      post.title.toLowerCase().includes(cleanSearchString) ||
      post.summary.toLowerCase().includes(cleanSearchString);

    return matchesTags && matchesSearch;
  });

  function toggleTag(tag: string) {
    setSelectedTags((prev) => toggleItem(prev, tag));
  }

  useEffect(() => {
    async function getPosts() {
      try {
        const response = await fetch("/posts.json");
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data: unknown = await response.json();
        if (Array.isArray(data)) {
          const validPosts = data.filter((post) => isPost(post));
          setPosts(validPosts);
          const droppedCount = data.length - validPosts.length;
          if (droppedCount > 0) {
            console.warn(`Dropped ${droppedCount} post(s) from /posts.json`);
          }
        }
      } catch (error) {
        console.log(error);
      }
    }
    getPosts();
  }, []);

  return (
    <>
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
          tags={getUniqueTags(posts)}
          selectedTags={selectedTags}
          onTagToggle={toggleTag}
          onClear={() => setSelectedTags([])}
        />
      </div>
      <PostList posts={filteredPosts} />
    </>
  );
}
