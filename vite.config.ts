// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     nitro (build-only using cloudflare as a default target), VITE_* env injection, @ path alias,
//     React/TanStack dedupe, error logger plugins, and sandbox detection (port/host/strictPort).
// Never set ssr.external or resolve.external: the Worker has no runtime module resolution, so
// the build fails. Never add compression (compressPublicAssets, vite-plugin-compression):
// hosting already compresses at the edge.
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";
import type { ConfigEnv } from "vite";

// Netlify sets NETLIFY=true during its builds. Load its adapter only there: importing it
// in the Lovable preview initializes Netlify's serverless runtime and crashes config loading.
const isNetlify = process.env["NETLIFY"] === "true";

export default async (env: ConfigEnv) => {
  const netlifyPlugin = isNetlify
    ? (await import("@netlify/vite-plugin-tanstack-start")).default()
    : null;

  // Pass wrapper options as an object: its callback form only accepts raw Vite options.
  return defineConfig({
    tanstackStart: {
      // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
      // nitro/vite builds from this
      server: { entry: "server" },
      // Single-page site with no backend: render "/" to static HTML at build time so
      // dist/client can be uploaded to plain shared hosting (no Node.js at runtime).
      // Discovery is pinned off so only the listed page is prerendered.
      pages: [{ path: "/" }],
      prerender: { enabled: true, autoStaticPathsDiscovery: false },
    },
    ...(netlifyPlugin ? { nitro: false as const, plugins: [netlifyPlugin] } : {}),
  })(env);
};
