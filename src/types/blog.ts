export type Author = {
  name: string;
  avatarUrl?: string;
};

export type Post = {
  id: number;
  title: string;
  coverImage?: string;
  body: string;
  date: string;
  tags?: string[];
  readingTime?: number;
  author: Author;
  slug: string;
};
