import { ArrowLeft, Clock } from "lucide-react";
import Link from "next/link";

import { formatPostDate } from "../posts";
import type { Post } from "../types";
import { TableOfContents } from "./table-of-contents";

export function PostArticle({ post }: { post: Post }) {
  return (
    <article className="w-full bg-neutral-950">
      <div
        aria-hidden="true"
        className="bg-blog-cover relative aspect-21/9 w-full overflow-hidden sm:aspect-3/1"
      />

      <div className="px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
        <div className="mx-auto max-w-350">
          <div className="flex flex-col gap-10 lg:flex-row lg:gap-16">
            <div className="min-w-0 flex-1">
              <header>
                <Link
                  href="/blog"
                  className="mb-6 inline-flex items-center gap-1.5 rounded-sm text-sm text-neutral-400 transition-colors hover:text-white focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
                >
                  <ArrowLeft className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                  All articles
                </Link>
                <h1 className="mb-6 text-3xl leading-title font-medium tracking-tight text-balance text-white sm:text-4xl md:text-5xl">
                  {post.title}
                </h1>
                <div className="mb-10 flex flex-wrap items-center gap-4 text-sm text-neutral-400">
                  <span className="font-medium text-white">{post.label}</span>
                  <span className="flex items-center gap-1 tabular-nums">
                    <Clock className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                    <time dateTime={post.publishedAt}>{formatPostDate(post.publishedAt)}</time>
                  </span>
                  <span>{post.readTime}</span>
                </div>
              </header>

              <div className="max-w-3xl">
                {post.sections.map((section, index) => (
                  <section key={section.id} id={section.id} className="scroll-mt-28">
                    {index > 0 && (
                      <h2 className="mt-10 mb-4 text-xl font-medium tracking-tight text-white sm:text-2xl">
                        {section.title}
                      </h2>
                    )}
                    {section.paragraphs.map(paragraph => (
                      <p
                        key={paragraph}
                        className="mb-6 text-base leading-relaxed text-neutral-300 sm:text-lg"
                      >
                        {paragraph}
                      </p>
                    ))}
                    {section.list && (
                      <ul className="mb-6 list-disc space-y-2 pl-6 text-base leading-relaxed text-neutral-300 marker:text-brand-pink sm:text-lg">
                        {section.list.map(item => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    )}
                  </section>
                ))}

                <aside className="mt-12 rounded-3xl border border-white/10 bg-neutral-900 p-6 sm:p-8">
                  <p className="text-lg font-medium text-white">
                    Sync Obsidian on Android, properly.
                  </p>
                  <p className="mt-2 text-neutral-400">
                    Obsync runs real Git on your phone: pull on open, push on leave.
                  </p>
                  <Link
                    href="/#download"
                    className="mt-5 inline-flex h-11 items-center rounded-full bg-white px-6 text-sm font-medium text-neutral-950 transition-colors hover:bg-neutral-200 focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-neutral-900 focus-visible:outline-none"
                  >
                    Get Obsync
                  </Link>
                </aside>
              </div>
            </div>

            <aside className="hidden w-64 shrink-0 lg:block">
              <TableOfContents sections={post.sections.map(({ id, title }) => ({ id, title }))} />
            </aside>
          </div>
        </div>
      </div>
    </article>
  );
}
