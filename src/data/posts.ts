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
    body: "Neovim lets you edit code quickly without lifting your hands from the keyboard, keeping you in a fast, uninterrupted flow. Find out how I use it in this post!",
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
    body: "A Corne keyboard keeps every key within a single finger’s reach, drastically reducing hand strain and wrist movement. Find out where I got mine from in this post!",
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
    body: "A Toyota GR Corolla gives you rally-bred, turbocharged performance in a practical daily hatchback. Want to know how it's been living with mine? Check out this post!",
    date: "2026-11-20",
    tags: ["#Cars", "#Engineering", "#Discussion"],
    readingTime: 15,
    author: defaultAuthor,
    slug: "gr-corolla-review",
  },
];

const uniqueTags = [...new Set(posts.flatMap((post) => post.tags ?? []))];

export { uniqueTags };
