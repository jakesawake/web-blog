import type { Post } from "../types/blog";
export const posts: Post[] = [
  {
    id: 1,
    title: "Why I use Neovim",
    coverImage:
      "https://user-images.githubusercontent.com/62098008/161417652-fd514310-a926-4ec7-af28-b2cfa3aa4b19.png",
    body: "test string for this post",
    date: "2026-11-01",
    tags: ["tech", "vim"],
    readingTime: 5,
    author: {
      name: "Jake Canlas",
      avatarUrl: "https://freesvg.org/img/bobo20150226a.png",
    },
  },
  {
    id: 2,
    title: "The Corne Keyboard",
    coverImage: "Corne keyboard here",
    body: "test string for this post",
    date: "2026-11-05",
    tags: ["tech", "keyboards", "discussion"],
    readingTime: 10,
    author: {
      name: "Jake Canlas",
      avatarUrl: "Random url for my avatar",
    },
  },
  {
    id: 3,
    title: "An all wheel drive rally car is... a corolla!?",
    coverImage: "Image of GR Corolla here",
    body: "test string for this post",
    date: "2026-11-20",
    tags: ["cars", "engineering", "discussion"],
    readingTime: 15,
    author: {
      name: "Jake Canlas",
      avatarUrl: "URL of Toyota GR Corolla here",
    },
  },
];
