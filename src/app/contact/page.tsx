import { Mail } from "lucide-react";

import { GithubIcon } from "@/components/ui/github-icon";
import { OptionalLink } from "@/components/ui/optional-link";
import { buildMetadata } from "@/lib/metadata";
import { hasValue, site } from "@/lib/site";

export const metadata = buildMetadata({
  title: "Contact",
  description: `Get in touch about ${site.name}: questions, bug reports or feedback.`,
  path: "/contact",
});

const channels = [
  {
    icon: Mail,
    title: "Email",
    desc: "Questions about the app, your purchase or this website.",
    action: hasValue(site.contactEmail) ? site.contactEmail : "Coming soon",
    href: hasValue(site.contactEmail) ? `mailto:${site.contactEmail}` : "",
  },
  {
    icon: GithubIcon,
    title: "GitHub",
    desc: "Bug reports, feature requests and contributions. The project is open source.",
    action: "Open an issue",
    href: site.githubUrl,
  },
] as const;

export default function ContactPage() {
  return (
    <main className="bg-neutral-950 px-4 pt-36 pb-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl">
        <h1 className="text-4xl font-medium tracking-tight text-white sm:text-5xl">Get in touch</h1>
        <p className="mt-5 max-w-xl text-lg text-pretty text-neutral-400">
          Found a bug, have an idea, or just want to say hi? Here&apos;s where to reach us.
        </p>
        <ul className="mt-12 grid gap-4 sm:grid-cols-2">
          {channels.map(({ icon: Icon, title, desc, action, href }) => (
            <li key={title}>
              <OptionalLink href={href} variant="card">
                <Icon className="h-5 w-5 text-brand-pink" aria-hidden="true" />
                <h2 className="mt-4 text-lg font-medium text-white">{title}</h2>
                <p className="mt-1.5 flex-1 text-sm text-pretty text-neutral-400">{desc}</p>
                <span className="mt-6 text-sm font-medium text-white">{action}</span>
              </OptionalLink>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
