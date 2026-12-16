"use client";

import dynamic from "next/dynamic";

// A Server Component cannot code-split a dynamic client import (see the
// Next.js lazy-loading guide), so this client wrapper keeps the WebGL engine
// and three.js out of the initial bundle.
const SyncEngine = dynamic(() =>
  import("@/components/blocks/obsync-engine").then(mod => mod.Features14),
);

export default SyncEngine;
