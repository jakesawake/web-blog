export type Author = {
  name: string;
  avatarUrl?: string;
};

export type Post = {
  id: number;
  title: string;
  coverImage?: string;
  summary: string;
  date: string;
  tags?: string[];
  readingTime?: number;
  author: Author;
  slug: string;
};

export type PostPreview = Pick<
  Post,
  | "title"
  | "slug"
  | "coverImage"
  | "date"
  | "tags"
  | "readingTime"
  | "author"
  | "summary"
>;
