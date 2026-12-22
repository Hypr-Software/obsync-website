import { SignalType } from "@/components/react-bits/signal-type";
import { site } from "@/lib/site";

import { HeroStream } from "./hero-stream";

export function Hero() {
  return (
    <section className="relative h-svh w-full overflow-hidden bg-neutral-950 select-none">
      <div aria-hidden="true" className="absolute inset-0">
        <HeroStream />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-5 h-48 bg-gradient-to-b from-transparent via-neutral-950/50 to-neutral-950"
      />
      <div className="pointer-events-none relative z-10 flex h-full flex-col items-center justify-center gap-5 px-4 text-center">
        <SignalType
          as="h1"
          text={site.name}
          color="#FFFFFF"
          glowColor="#5227FF"
          glow={0.9}
          order="start"
          trigger="mount"
          className="text-6xl font-semibold tracking-tight sm:text-8xl"
        />
        <p className="max-w-md text-lg text-neutral-300 sm:text-xl">{site.tagline}</p>
      </div>
    </section>
  );
}
