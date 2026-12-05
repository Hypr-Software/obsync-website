import type { ReactNode } from "react";

import { site } from "@/lib/site";

export type LegalSection = { title: string; body: ReactNode };

export function LegalPage({
  title,
  sections,
}: {
  title: string;
  sections: readonly LegalSection[];
}) {
  return (
    <main className="bg-neutral-950 px-4 pt-36 pb-24 sm:px-6 lg:px-8">
      <article className="mx-auto max-w-3xl">
        <h1 className="text-4xl font-medium tracking-tight text-white sm:text-5xl">{title}</h1>
        <p className="mt-4 text-sm text-neutral-500">Last updated: {site.legalUpdatedAt}</p>
        {sections.map(section => (
          <section key={section.title} className="mt-10">
            <h2 className="text-xl font-medium tracking-tight text-white">{section.title}</h2>
            <div className="mt-3 space-y-4 text-base leading-relaxed text-neutral-300">
              {section.body}
            </div>
          </section>
        ))}
      </article>
    </main>
  );
}
