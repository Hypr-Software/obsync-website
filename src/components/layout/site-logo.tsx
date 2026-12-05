import Image from "next/image";
import Link from "next/link";

import { site } from "@/lib/site";

export function SiteLogo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      aria-label={`${site.name} home`}
      className={`flex items-center gap-2.5 rounded-full text-lg font-semibold tracking-tight text-white focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-neutral-950 focus-visible:outline-none ${className ?? ""}`}
    >
      <Image
        src="/logo.svg"
        alt=""
        width={32}
        height={32}
        priority
        draggable={false}
        className="h-8 w-8"
      />
      {site.name}
    </Link>
  );
}
