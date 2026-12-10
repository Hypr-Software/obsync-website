"use client";

import { AsciiStream } from "@/components/react-bits/ascii-stream";
import { SignalType } from "@/components/react-bits/signal-type";
import { site } from "@/lib/site";

export function Hero() {
  return (
    <section className="relative h-svh w-full overflow-hidden bg-neutral-950 select-none">
      <div aria-hidden="true" className="absolute inset-0">
        <AsciiStream
          colors={["#5227FF", "#190860"]}
          backgroundColor="#000000"
          text="Obsync"
          shuffle={0}
          spacing={1.9}
          angle={90}
          spread={0.7}
          curve={2.1}
          skew={0}
          rows={4}
          speed={1}
          glyphs={0.95}
          beam={1.4}
          flare={1.2}
          glow={1.1}
          ignite={2}
          quality={0.8}
          fade={0.4}
        />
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
        <p className="max-w-md text-lg text-pretty text-neutral-300 sm:text-xl">{site.tagline}</p>
      </div>
    </section>
  );
}
