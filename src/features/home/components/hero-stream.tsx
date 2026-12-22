"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

// The stream engine pulls three.js; load it only once the page is idle so the
// hero paints from CSS alone.
const Stream = dynamic(() =>
  import("@/components/react-bits/ascii-stream").then(mod => mod.AsciiStream),
);

export function HeroStream() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const start = () => setMounted(true);
    if (typeof window.requestIdleCallback === "function") {
      const idle = window.requestIdleCallback(start, { timeout: 2000 });
      return () => window.cancelIdleCallback(idle);
    }
    const timer = window.setTimeout(start, 1200);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <>
      <div aria-hidden="true" className="hero-stream-poster absolute inset-0" />
      {mounted && (
        <div className="absolute inset-0 animate-in fade-in duration-1000">
          <Stream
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
      )}
    </>
  );
}
