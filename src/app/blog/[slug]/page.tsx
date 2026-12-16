import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import { PostArticle } from "@/features/blog/components/post-article";
import { getPostBySlug, posts } from "@/features/blog/posts";
import { buildMetadata } from "@/lib/metadata";

export function generateStaticParams() {
  return posts.map(post => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};
  return {
    ...buildMetadata({ title: post.title, description: post.description, path: `/blog/${slug}` }),
    keywords: [...post.keywords],
  };
}

export default function BlogPostPage({ params }: PageProps<"/blog/[slug]">) {
  return (
    <main className="pt-20">
      <Suspense fallback={null}>
        <BlogPostContent params={params} />
      </Suspense>
    </main>
  );
}

async function BlogPostContent({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();
  return <PostArticle post={post} />;
}
