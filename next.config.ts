import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* React Compiler
   * https://nextjs.org/docs/app/api-reference/config/next-config-js/reactCompiler
   */
  reactCompiler: true,

  /* Enabling PPR & Cache Components
   * https://nextjs.org/docs/app/api-reference/config/next-config-js/cacheComponents
   */
  cacheComponents: true,

  /* Partial Prefetching
   * https://nextjs.org/docs/app/api-reference/config/next-config-js/partialPrefetching
   */
  partialPrefetching: true,

  experimental: {
    useTypeScriptCli: true, // TypeScript 7.0 CLI for native speed
    // Dev-only fix: the instant-validation worker can't resolve module factories
    // for `next/dynamic` client references (vercel/next.js#98393), throwing a
    // false "Could not validate `instant`" error on every prefetch of `/`.
    // Remove once the fix ships in a stable Next.js release (16.6+).
    devValidationWorker: false,
  },
};

export default nextConfig;
