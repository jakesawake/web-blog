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
      avatarUrl:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQd7felfpj44Z-vOMMOGj0rcQzyO-QUqHmWNtfyYl-x-A&s=10",
    },
  },
  {
    id: 2,
    title: "The Corne Keyboard",
    coverImage: "https://i.redd.it/mepgu0lcltud1.jpg",
    body: "test string for this post",
    date: "2026-11-05",
    tags: ["tech", "keyboards", "discussion"],
    readingTime: 10,
    author: {
      name: "Jake Canlas",
      avatarUrl:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQd7felfpj44Z-vOMMOGj0rcQzyO-QUqHmWNtfyYl-x-A&s=10",
    },
  },
  {
    id: 3,
    title: "An all wheel drive rally car is... a corolla!?",
    coverImage:
      "https://toyotacanada.scene7.com/is/image/toyotacanada/toyota-2026-gr-corolla-core-exterior-white-front-garage",
    body: "test string for this post",
    date: "2026-11-20",
    tags: ["cars", "engineering", "discussion"],
    readingTime: 15,
    author: {
      name: "Jake Canlas",
      avatarUrl:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQd7felfpj44Z-vOMMOGj0rcQzyO-QUqHmWNtfyYl-x-A&s=10",
    },
  },
];
