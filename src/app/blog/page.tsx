import { PostGrid } from "@/features/blog/components/post-grid";
import { posts } from "@/features/blog/posts";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata({
  title: "Blog: syncing Obsidian on Android",
  description:
    "Guides and comparisons on syncing an Obsidian vault on Android with Git, GitHub and Obsync.",
  path: "/blog",
});

export default function BlogPage() {
  return (
    <main className="pt-24">
      <PostGrid
        posts={posts}
        headingLevel="h1"
        heading="Syncing Obsidian on Android"
        intro="Guides, fixes and honest comparisons for keeping your vault in sync on mobile."
      />
    </main>
  );
}
