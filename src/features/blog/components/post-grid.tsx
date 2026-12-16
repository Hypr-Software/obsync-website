import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

import { formatPostDate } from "../posts";
import type { Post } from "../types";
import { StaggerGroup, StaggerItem } from "@/lib/motion";

type PostGridProps = {
  posts: readonly Post[];
  heading: string;
  intro: string;
  headingLevel?: "h1" | "h2";
};

export function PostGrid({ posts, heading, intro, headingLevel = "h2" }: PostGridProps) {
  const Heading = headingLevel;

  return (
    <section className="w-full bg-white py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 dark:bg-neutral-950">
      <div className="max-w-350 mx-auto w-full">
        <StaggerGroup staggerChildren={0.1}>
          <StaggerItem y={24} duration={0.6} className="max-w-3xl">
            <Heading className="text-3xl sm:text-4xl lg:text-5xl font-medium leading-title tracking-tight text-neutral-950 dark:text-white text-balance">
              {heading}
            </Heading>
            <p className="mt-5 max-w-2xl text-base sm:text-lg leading-relaxed text-neutral-600 dark:text-neutral-400 text-pretty">
              {intro}
            </p>
          </StaggerItem>

          <div className="mt-12 grid grid-cols-1 gap-10 sm:mt-16 md:grid-cols-3 md:gap-8 lg:gap-10">
            {posts.map(post => (
              <StaggerItem key={post.slug} y={24} duration={0.6}>
                <Link
                  href={`/blog/${post.slug}`}
                  className="group block rounded-3xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950 focus-visible:ring-offset-4 focus-visible:ring-offset-white dark:focus-visible:ring-white dark:focus-visible:ring-offset-neutral-950"
                >
                  <div className="relative aspect-4/3 overflow-hidden rounded-3xl bg-neutral-100 dark:bg-neutral-900">
                    <div
                      aria-hidden="true"
                      className="bg-blog-cover flex h-full w-full items-end p-6 transition-transform duration-500 ease-reveal motion-safe:group-hover:scale-103"
                    >
                      <span className="font-mono text-sm text-brand-pink">git pull --rebase</span>
                    </div>
                    <span className="absolute bottom-4 right-4 grid h-10 w-10 place-items-center rounded-full bg-white text-neutral-950 transition-transform duration-200 ease-reveal motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5">
                      <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
                    </span>
                  </div>

                  <h3 className="mt-6 text-xl lg:text-2xl font-medium leading-snug tracking-tight text-neutral-950 transition-colors duration-200 group-hover:text-neutral-600 dark:text-white dark:group-hover:text-neutral-300 text-balance">
                    {post.title}
                  </h3>
                  <p className="mt-3 text-sm sm:text-base leading-relaxed text-neutral-600 dark:text-neutral-400 line-clamp-2">
                    {post.description}
                  </p>
                  <div className="mt-4 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm text-neutral-500 dark:text-neutral-400">
                    <span className="font-medium text-neutral-950 dark:text-white">
                      {post.label}
                    </span>
                    <span className="h-1 w-1 rounded-full bg-neutral-300 dark:bg-neutral-700" />
                    <span>{formatPostDate(post.publishedAt)}</span>
                    <span className="h-1 w-1 rounded-full bg-neutral-300 dark:bg-neutral-700" />
                    <span>{post.readTime}</span>
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </div>
        </StaggerGroup>
      </div>
    </section>
  );
}
