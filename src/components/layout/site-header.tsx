"use client";

import { Navigation6 } from "@/components/blocks/navigation-6";
import { SiteLogo } from "@/components/layout/site-logo";
import { GithubIcon } from "@/components/ui/github-icon";
import { OptionalLink } from "@/components/ui/optional-link";
import { PlayStoreButton } from "@/components/ui/play-store-button";
import { site } from "@/lib/site";

const navItems = [
  { label: "Home", href: "/" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
] as const;

function HeaderActions({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <>
      <OptionalLink href={site.githubUrl} onClick={onNavigate} variant="headerPill">
        <GithubIcon className="h-4 w-4" />
        <span>GitHub</span>
      </OptionalLink>
      <PlayStoreButton onClick={onNavigate} />
    </>
  );
}

function renderHeaderActions(onNavigate: () => void) {
  return <HeaderActions onNavigate={onNavigate} />;
}

export function SiteHeader() {
  return <Navigation6 items={navItems} logo={<SiteLogo />} actions={renderHeaderActions} />;
}
