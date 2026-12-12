import type { Author, Post } from "../types/blog";
import headShot from "../assets/XBASE-headshot.png";
import neovimImg from "../assets/neovim.webp";
import corneImg from "../assets/corne-image.webp";
import grCorollaImg from "../assets/gr-corolla.jpg";

const defaultAuthor: Author = {
  name: "Jake Canlas",
  avatarUrl: headShot,
};

export const posts: Post[] = [
  {
    id: 1,
    title: "Why I use Neovim",
    coverImage: neovimImg,
    summary:
      "Neovim is a fast, open-source, keyboard-driven text editor forked from Vim in 2014. It uses modal editing (such as Normal, Insert, Visual, and Command modes) and supports Lua scripting, asynchronous plugins, and built-in Language Server Protocol (LSP) features. Learn more about my config in this post!",
    date: "2026-11-01",
    tags: ["#Tech", "#Vim"],
    readingTime: 5,
    author: defaultAuthor,
    slug: "why-i-use-neovim",
  },
  {
    id: 2,
    title: "The Corne Keyboard",
    coverImage: corneImg,
    summary:
      "A look at the Corne keyboard, a compact, 42-key split mechanical board built for ergonomics and efficiency. By ditching traditional outer rows and relying on customizable thumb clusters and layers, it keeps every key within a single finger's reach. Want to know where I got mine and what my config looks like? Check out this post!",
    date: "2026-11-05",
    tags: ["#Tech", "#Keyboards", "#Discussion"],
    readingTime: 10,
    author: defaultAuthor,
    slug: "the-corne-keyboard",
  },
  {
    id: 3,
    title: "An all wheel drive rally car is... a corolla!?",
    coverImage: grCorollaImg,
    summary:
      "I bought my 2026 Toyota GR Corolla because I wanted a car that refuses to compromise between raw driving fun and everyday practicality. Coming from a rear-wheel-drive sports coupe, I needed something that could handle all four seasons without giving up the engagement of a manual transmission or sharp handling. Find out about the little (or big) things I love about my GR Corolla in this post!",
    date: "2026-11-20",
    tags: ["#Cars", "#Engineering", "#Discussion"],
    readingTime: 15,
    author: defaultAuthor,
    slug: "gr-corolla-review",
  },
];

const uniqueTags = [...new Set(posts.flatMap((post) => post.tags ?? []))];

export { uniqueTags };
