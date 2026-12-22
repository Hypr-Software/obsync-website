#!/usr/bin/env node
// Audits the prerendered routes for heavy dependencies that load before user
// interaction. Guards against the silent failure mode where next/dynamic is
// called from a Server Component (code splitting is not supported there, so
// the chunk stays in the initial set with no build error) and against
// showcase components that pull WebGL/GSAP engines into the first load.
//
// Usage:
//   pnpm check:bundle            build, then audit (default)
//   node scripts/check-bundle.mjs --no-build   audit existing .next output
//   node scripts/check-bundle.mjs --json       machine-readable output
//   node scripts/check-bundle.mjs --strict     escalate preloaded-only hits to failures
//
// Exit codes: 0 clean, 1 violations, 2 build/output problem.

import { spawnSync } from "node:child_process";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { gzipSync } from "node:zlib";
import { join, relative } from "node:path";

// Extend when a new heavy library is adopted. Patterns are verified against
// minified output: they must appear in the library's chunks and never in app
// chunks (checked 2026-12-25 against three@0.187).
const MARKERS = [
  { label: "three.js / WebGL engine", patterns: ["WebGLRenderer", "BufferGeometry"] },
  { label: "gsap", patterns: ["GSAP", "gsap"] },
  { label: "pixi.js", patterns: ["PIXI", "pixi.js"] },
];

const args = new Set(process.argv.slice(2));
const json = args.has("--json");
const strict = args.has("--strict");
const noBuild = args.has("--no-build");

const routeRoot = join(process.cwd(), ".next", "server", "app");
const chunkRoot = join(process.cwd(), ".next", "static", "chunks");

const die = (message, code = 2) => {
  if (json) {
    console.log(JSON.stringify({ ok: false, error: message }, null, 2));
  } else {
    console.error(`✗ ${message}`);
  }
  process.exit(code);
};

if (!noBuild) {
  const build = spawnSync("pnpm", ["build"], { stdio: "inherit" });
  if (build.status !== 0) die("next build failed — fix the build before auditing", 2);
}
if (!statSync(routeRoot, { throwIfNoEntry: false })?.isDirectory()) {
  die("no .next/server/app output found — run pnpm check:bundle (with build) first", 2);
}

const htmlFiles = [];
const walk = dir => {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) walk(path);
    else if (entry.name.endsWith(".html")) htmlFiles.push(path);
  }
};
walk(routeRoot);
if (htmlFiles.length === 0) die("no prerendered routes found under .next/server/app", 2);

const routeName = path => {
  const clean = relative(routeRoot, path).replace(/\.html$/, "");
  return clean === "index" ? "/" : `/${clean}`;
};

const scriptSrcs = html =>
  [...html.matchAll(/<script[^>]*\ssrc="(\/_next\/static\/chunks\/[^"]+)"/g)].map(
    match => match[1],
  );
const preloadSrcs = html =>
  [...html.matchAll(/<link[^>]*rel="preload"[^>]*>/g)]
    .map(match => match[0].match(/href="(\/_next\/static\/chunks\/[^"]+)"/)?.[1])
    .filter(Boolean);

const chunkCache = new Map();
const readChunk = src => {
  const cached = chunkCache.get(src);
  if (cached) return cached;
  const path = join(chunkRoot, src.split("/").pop());
  const content = statSync(path, { throwIfNoEntry: false }) ? readFileSync(path, "utf8") : null;
  chunkCache.set(src, content);
  return content;
};

const findMarkers = content =>
  content
    ? MARKERS.flatMap(marker =>
        marker.patterns
          .filter(pattern => content.includes(pattern))
          .map(pattern => ({ label: marker.label, pattern })),
      )
    : [];

const routes = [];
const chunkSizes = new Map();

for (const path of htmlFiles) {
  const html = readFileSync(path, "utf8");
  const executed = [...new Set(scriptSrcs(html))];
  const preloaded = [...new Set(preloadSrcs(html))].filter(src => !executed.includes(src));
  const violations = [];
  const warnings = [];

  for (const src of executed) {
    for (const { label, pattern } of findMarkers(readChunk(src))) {
      violations.push({ tier: "executed", chunk: src, marker: pattern, label });
    }
  }
  for (const src of preloaded) {
    for (const { label, pattern } of findMarkers(readChunk(src))) {
      warnings.push({ tier: "preloaded", chunk: src, marker: pattern, label });
    }
  }
  for (const src of [...executed, ...preloaded]) {
    const content = readChunk(src);
    if (content && !chunkSizes.has(src)) chunkSizes.set(src, content.length);
  }
  routes.push({ route: routeName(path), executed, preloaded, violations, warnings });
}

const executedChunks = new Set(routes.flatMap(route => route.executed));
const rawBytes = [...executedChunks].reduce((sum, src) => sum + (chunkSizes.get(src) ?? 0), 0);
const gzipBytes = [...executedChunks].reduce(
  (sum, src) => sum + gzipSync(readFileSync(join(chunkRoot, src.split("/").pop()))).length,
  0,
);
const failures = routes.flatMap(route => route.violations);
const preloadedHits = routes.flatMap(route => route.warnings);
const ok = failures.length === 0 && (!strict || preloadedHits.length === 0);

if (json) {
  console.log(
    JSON.stringify(
      {
        ok,
        totals: { routes: routes.length, executedChunks: executedChunks.size, rawBytes, gzipBytes },
        violations: failures,
        preloadWarnings: preloadedHits,
        routes,
      },
      null,
      2,
    ),
  );
} else {
  console.log(
    `check:bundle — ${routes.length} routes, ${executedChunks.size} executed chunks ` +
      `(${(rawBytes / 1024).toFixed(0)} KB raw / ${(gzipBytes / 1024).toFixed(0)} KB gzip)`,
  );
  for (const route of routes) {
    for (const hit of [...route.violations, ...(strict ? route.warnings : [])]) {
      console.error(
        `✗ ${route.route} — ${hit.chunk.split("/").pop()} contains "${hit.marker}" (${hit.label}, ${hit.tier})`,
      );
    }
  }
  for (const hit of preloadedHits) {
    if (strict) continue;
    const route = routes.find(entry => entry.warnings.includes(hit));
    console.warn(
      `! ${route?.route} — ${hit.chunk.split("/").pop()} preloads "${hit.marker}" (${hit.label})` +
        ` — downloaded but not executed; --strict fails on this`,
    );
  }
  if (ok) console.log("✓ no heavy-dep markers in the initial load");
}

process.exit(ok ? 0 : 1);
