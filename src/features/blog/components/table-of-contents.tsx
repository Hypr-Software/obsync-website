"use client";

import { useEffect, useState } from "react";

import type { PostSection } from "../types";

type TableOfContentsProps = {
  sections: readonly Pick<PostSection, "id" | "title">[];
};

export function TableOfContents({ sections }: TableOfContentsProps) {
  const [activeId, setActiveId] = useState(sections[0]?.id);

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        }
      },
      { rootMargin: "-20% 0px -60% 0px", threshold: 0 },
    );
    for (const section of sections) {
      const element = document.getElementById(section.id);
      if (element) observer.observe(element);
    }
    return () => observer.disconnect();
  }, [sections]);

  return (
    <nav aria-label="Table of contents" className="sticky top-28">
      <ul className="space-y-1 border-l-2 border-neutral-800">
        {sections.map(section => (
          <li key={section.id}>
            <a
              href={`#${section.id}`}
              aria-current={activeId === section.id ? "location" : undefined}
              className={`block py-1.5 pl-4 text-sm transition-colors duration-200 focus-visible:text-white focus-visible:outline-none ${
                activeId === section.id
                  ? "-ml-0.5 border-l-2 border-white font-medium text-white"
                  : "text-neutral-400 hover:text-white"
              }`}
            >
              {section.title}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
