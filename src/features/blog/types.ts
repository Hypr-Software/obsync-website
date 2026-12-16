export type PostSection = {
  id: string;
  title: string;
  paragraphs: readonly string[];
  list?: readonly string[];
};

export type Post = {
  slug: string;
  title: string;
  description: string;
  label: string;
  publishedAt: string;
  readTime: string;
  keywords: readonly string[];
  sections: readonly PostSection[];
};
